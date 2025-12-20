/**
 * Hono-based Cloudflare Worker for TheHoleTruth.org v2.1
 * Tools website with FOIA generator and transparency database
 *
 * Features:
 * - Transparency API (Neon database queries)
 * - FOIA Generator with Claude AI
 * - Static file serving from Workers Assets
 */

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { eq } from 'drizzle-orm';
import { jurisdictions, statuteTexts } from './db/schema-transparency';

// Cloudflare Workers environment bindings
type Bindings = {
  DATABASE_URL?: string;
  ANTHROPIC_API_KEY?: string;
  AUTH0_DOMAIN?: string;
  AUTH0_CLIENT_ID?: string;
  AUTH0_AUDIENCE?: string;
  ASSETS: Fetcher; // Static assets binding
  HYPERDRIVE?: Hyperdrive; // Neon database connection pooling
  SECRETS?: {
    get: (key: string) => Promise<string | null>;
  }; // Secrets Store binding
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
    site: 'TheHoleTruth.org',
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
// FOIA GENERATOR API (Placeholder - full implementation requires more work)
// ============================================

app.post('/api/foia-generator/chat', async (c) => {
  return c.json({
    error: 'FOIA Generator not yet implemented in Hono worker',
    message: 'This feature requires additional setup with Anthropic AI integration'
  }, 501);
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
