/**
 * Hono-based Cloudflare Worker for TheHOLEFoundation.org v2
 * Corporate website with transparency tools - NO FOIA Generator
 *
 * Features:
 * - Transparency API (Neon database queries)
 * - Static file serving from Workers Assets
 */

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { eq, and, sql as drizzleSql, desc, asc } from 'drizzle-orm';
import {
  jurisdictions,
  statuteTexts,
  rightsOfAccess,
  wikiJurisdictionPages,
} from '@hole-foundation/transparency-database';

// Cloudflare Workers environment bindings
type Bindings = {
  DATABASE_URL?: string;
  AUTH0_DOMAIN?: string;
  AUTH0_CLIENT_ID?: string;
  AUTH0_AUDIENCE?: string;
  ASSETS: Fetcher; // Static assets binding
  HYPERDRIVE?: Hyperdrive; // Neon database connection pooling
  SECRETS?: {
    get: (key: string) => Promise<string | null>;
  }; // Secrets Store binding (preferred method)
};

type Variables = {
  db: ReturnType<typeof drizzle>;
  sql: ReturnType<typeof neon>;
};

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>();

// ============================================
// MIDDLEWARE
// ============================================

// CORS middleware
app.use('*', cors());

// Initialize database middleware
app.use('*', async (c, next) => {
  // Use Hyperdrive for database connection (better performance with connection pooling)
  if (c.env.HYPERDRIVE) {
    const sql = neon(c.env.HYPERDRIVE.connectionString);
    c.set('sql', sql);
    c.set('db', drizzle(sql));
  } else {
    // Fallback to direct DATABASE_URL from Secrets Store or env var
    let DATABASE_URL = c.env.DATABASE_URL;
    if (!DATABASE_URL && c.env.SECRETS) {
      DATABASE_URL = await c.env.SECRETS.get('DATABASE_URL') || undefined;
    }
    if (DATABASE_URL) {
      const sql = neon(DATABASE_URL);
      c.set('sql', sql);
      c.set('db', drizzle(sql));
    }
  }

  await next();
});

// ============================================
// API ROUTES
// ============================================

// Simple ping endpoint
app.get('/api/ping', (c) => {
  return c.json({
    message: 'pong',
    site: 'TheHOLEFoundation.org',
    timestamp: new Date().toISOString()
  });
});

// ============================================
// TRANSPARENCY API ROUTES
// ============================================

// Get all jurisdictions
app.get('/api/transparency/jurisdictions', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const allJurisdictions = await db
      .select({
        id: jurisdictions.id,
        name: jurisdictions.name,
        shortName: jurisdictions.shortName,
        type: jurisdictions.type,
        statuteName: jurisdictions.statuteName,
        statuteCitation: jurisdictions.statuteCitation,
        population: jurisdictions.population,
        capitalCity: jurisdictions.capitalCity,
        officialWebsite: jurisdictions.officialWebsite,
      })
      .from(jurisdictions)
      .where(eq(jurisdictions.isActive, 1));

    const transformedData = allJurisdictions.reduce((acc, jurisdiction) => {
      const code = jurisdiction.shortName || jurisdiction.id.toUpperCase().slice(0, 2);

      acc[code] = {
        name: jurisdiction.name,
        code: code,
        statuteName: jurisdiction.statuteName || 'Public Information Act',
        statuteCitation: jurisdiction.statuteCitation || 'N/A',
        population: jurisdiction.population || 0,
        capitalCity: jurisdiction.capitalCity || '',
        officialWebsite: jurisdiction.officialWebsite || '',
        responseTime: '5-10 business days',
        exemptions: 8,
      };

      return acc;
    }, {} as Record<string, any>);

    return c.json(transformedData);
  } catch (error) {
    console.error('Error fetching jurisdictions:', error);
    return c.json({ error: 'Failed to fetch jurisdiction data' }, 500);
  }
});

// Get specific jurisdiction
app.get('/api/transparency/jurisdiction/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const jurisdictionId = code.toLowerCase();

    const jurisdiction = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!jurisdiction.length) {
      return c.json({ error: 'Jurisdiction not found' }, 404);
    }

    const data = jurisdiction[0];

    return c.json({
      id: data.id,
      name: data.name,
      shortName: data.shortName,
      type: data.type,
      statuteName: data.statuteName,
      statuteCitation: data.statuteCitation,
      population: data.population,
      capitalCity: data.capitalCity,
      officialWebsite: data.officialWebsite,
      responseTime: '5-10 business days',
      exemptions: [],
      processingRequirements: {},
      feesAndCosts: {},
    });
  } catch (error) {
    console.error('Error fetching jurisdiction:', error);
    return c.json({ error: 'Failed to fetch jurisdiction data' }, 500);
  }
});

// Get statute text
app.get('/api/transparency/statute/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const jurisdictionId = code.toLowerCase();

    const statute = await db
      .select({
        fullText: statuteTexts.fullText,
        statuteName: statuteTexts.statuteName,
        statuteCitation: statuteTexts.statuteCitation,
        lastAmended: statuteTexts.lastAmended,
      })
      .from(statuteTexts)
      .where(eq(statuteTexts.jurisdictionId, jurisdictionId))
      .limit(1);

    if (!statute.length) {
      return c.json({ error: 'Statute text not found' }, 404);
    }

    return c.json(statute[0]);
  } catch (error) {
    console.error('Error fetching statute text:', error);
    return c.json({ error: 'Failed to fetch statute text' }, 500);
  }
});

// ============================================
// TRANSPARENCY API V2 - FULL 990 RIGHTS!
// ============================================

/**
 * GET /api/v2/transparency/jurisdictions
 * Get all 52 jurisdictions with their rights counts
 */
app.get('/api/v2/transparency/jurisdictions', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const allJurisdictions = await db
      .select({
        id: jurisdictions.id,
        name: jurisdictions.name,
        shortName: jurisdictions.shortName,
        type: jurisdictions.type,
        statuteName: jurisdictions.statuteName,
        statuteCitation: jurisdictions.statuteCitation,
      })
      .from(jurisdictions)
      .where(eq(jurisdictions.isActive, true))
      .orderBy(asc(jurisdictions.name));

    // Get rights counts for each jurisdiction
    const rightsCountsRaw = await db
      .select({
        jurisdictionId: rightsOfAccess.jurisdictionId,
        count: drizzleSql<number>`cast(count(*) as int)`,
      })
      .from(rightsOfAccess)
      .groupBy(rightsOfAccess.jurisdictionId);

    const rightsCounts = new Map(rightsCountsRaw.map((r) => [r.jurisdictionId, r.count]));

    const enriched = allJurisdictions.map((j) => ({
      ...j,
      rightsCount: rightsCounts.get(j.id) || 0,
    }));

    return c.json(enriched);
  } catch (error) {
    console.error('Error fetching jurisdictions:', error);
    return c.json({ error: 'Failed to fetch jurisdictions' }, 500);
  }
});

/**
 * GET /api/v2/transparency/jurisdiction/:code
 * Get detailed info with rights breakdown by category
 */
app.get('/api/v2/transparency/jurisdiction/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const jurisdictionId = code.toLowerCase();

    const jurisdiction = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!jurisdiction.length) {
      return c.json({ error: 'Jurisdiction not found' }, 404);
    }

    // Get rights count by category
    const rightsByCategory = await db
      .select({
        category: rightsOfAccess.rightCategory,
        count: drizzleSql<number>`cast(count(*) as int)`,
      })
      .from(rightsOfAccess)
      .where(eq(rightsOfAccess.jurisdictionId, jurisdictionId))
      .groupBy(rightsOfAccess.rightCategory);

    return c.json({
      ...jurisdiction[0],
      rightsByCategory: rightsByCategory.reduce(
        (acc, r) => {
          if (r.category) acc[r.category] = r.count;
          return acc;
        },
        {} as Record<string, number>
      ),
    });
  } catch (error) {
    console.error('Error fetching jurisdiction:', error);
    return c.json({ error: 'Failed to fetch jurisdiction' }, 500);
  }
});

/**
 * GET /api/v2/transparency/rights/:code
 * Get ALL rights for a jurisdiction - THE 990 RIGHTS WITH STRATEGIC GUIDANCE!
 */
app.get('/api/v2/transparency/rights/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const category = c.req.query('category');
    const priority = c.req.query('priority');
    const jurisdictionId = code.toLowerCase();

    const conditions = [eq(rightsOfAccess.jurisdictionId, jurisdictionId)];

    if (category) {
      conditions.push(eq(rightsOfAccess.rightCategory, category));
    }
    if (priority) {
      conditions.push(eq(rightsOfAccess.priority, priority));
    }

    const rights = await db
      .select()
      .from(rightsOfAccess)
      .where(and(...conditions))
      .orderBy(desc(rightsOfAccess.priority), asc(rightsOfAccess.rightCategory));

    return c.json({
      jurisdictionId,
      totalRights: rights.length,
      rights: rights.map((r) => ({
        id: r.id,
        category: r.rightCategory,
        name: r.rightName,
        shortDescription: r.shortDescription,
        citation: r.statutoryCitation,
        priority: r.priority,
        assertionLanguage: r.assertionLanguage, // THE GOLD!
        conditions: r.conditions,
        verificationStatus: r.verificationStatus,
        lastVerified: r.lastVerified,
      })),
    });
  } catch (error) {
    console.error('Error fetching rights:', error);
    return c.json({ error: 'Failed to fetch rights' }, 500);
  }
});

/**
 * GET /api/v2/transparency/rights/:code/:rightId
 * Get FULL details for a specific right
 */
app.get('/api/v2/transparency/rights/:code/:rightId', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const rightId = c.req.param('rightId');

    const right = await db
      .select()
      .from(rightsOfAccess)
      .where(eq(rightsOfAccess.id, rightId))
      .limit(1);

    if (!right.length) {
      return c.json({ error: 'Right not found' }, 404);
    }

    return c.json(right[0]);
  } catch (error) {
    console.error('Error fetching right details:', error);
    return c.json({ error: 'Failed to fetch right details' }, 500);
  }
});

/**
 * GET /api/v2/transparency/critical-rights/:code
 * Get CRITICAL priority rights
 */
app.get('/api/v2/transparency/critical-rights/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const jurisdictionId = code.toLowerCase();

    const criticalRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.priority, 'critical')
        )
      );

    return c.json({
      jurisdictionId,
      totalCriticalRights: criticalRights.length,
      rights: criticalRights.map((r) => ({
        id: r.id,
        category: r.rightCategory,
        name: r.rightName,
        shortDescription: r.shortDescription,
        citation: r.statutoryCitation,
        assertionLanguage: r.assertionLanguage,
        strategicValueNotes: r.strategicValueNotes,
        conditions: r.conditions,
      })),
    });
  } catch (error) {
    console.error('Error fetching critical rights:', error);
    return c.json({ error: 'Failed to fetch critical rights' }, 500);
  }
});

/**
 * GET /api/v2/transparency/foia-context/:code
 * Comprehensive FOIA request generation context
 */
app.get('/api/v2/transparency/foia-context/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const jurisdictionId = code.toLowerCase();

    const jurisdiction = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!jurisdiction.length) {
      return c.json({ error: 'Jurisdiction not found' }, 404);
    }

    // Get categorized rights
    const timelinessRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'timeliness_rights')
        )
      )
      .orderBy(desc(rightsOfAccess.priority));

    const feeWaiverRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'fee_waiver')
        )
      );

    const appealRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'appeal_rights')
        )
      );

    const enhancedAccessRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'enhanced_access')
        )
      );

    return c.json({
      jurisdiction: jurisdiction[0],
      timelinessRights: timelinessRights.map((r) => ({
        name: r.rightName,
        citation: r.statutoryCitation,
        assertionLanguage: r.assertionLanguage,
        conditions: r.conditions,
      })),
      feeWaiverRights: feeWaiverRights.map((r) => ({
        name: r.rightName,
        citation: r.statutoryCitation,
        assertionLanguage: r.assertionLanguage,
        conditions: r.conditions,
      })),
      appealRights: appealRights.map((r) => ({
        name: r.rightName,
        citation: r.statutoryCitation,
        assertionLanguage: r.assertionLanguage,
      })),
      enhancedAccessRights: enhancedAccessRights.map((r) => ({
        name: r.rightName,
        citation: r.statutoryCitation,
        assertionLanguage: r.assertionLanguage,
      })),
    });
  } catch (error) {
    console.error('Error fetching FOIA context:', error);
    return c.json({ error: 'Failed to fetch FOIA context' }, 500);
  }
});

/**
 * GET /api/v2/transparency/wiki/:code
 * Get pre-composed wiki page
 */
app.get('/api/v2/transparency/wiki/:code', async (c) => {
  try {
    const db = c.get('db');
    if (!db) {
      return c.json({ error: 'Database not configured' }, 500);
    }

    const code = c.req.param('code');
    const jurisdictionId = code.toLowerCase();

    const wikiPage = await db
      .select()
      .from(wikiJurisdictionPages)
      .where(eq(wikiJurisdictionPages.jurisdictionId, jurisdictionId))
      .limit(1);

    if (!wikiPage.length) {
      return c.json({ error: 'Wiki page not found' }, 404);
    }

    return c.json(wikiPage[0]);
  } catch (error) {
    console.error('Error fetching wiki page:', error);
    return c.json({ error: 'Failed to fetch wiki page' }, 500);
  }
});

// ============================================
// EXPORT - Let Cloudflare handle static assets
// ============================================

// Export Hono app wrapped for static assets
export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext) {
    const url = new URL(request.url);

    // API routes handled by Hono
    if (url.pathname.startsWith('/api/')) {
      return app.fetch(request, env, ctx);
    }

    // Everything else served by Cloudflare Assets
    return env.ASSETS.fetch(request);
  }
};
