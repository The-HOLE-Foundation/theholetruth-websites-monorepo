/**
 * Transparency API v2 - Uses EXISTING Neon Database Structure
 *
 * This API exposes the 990 rights of access, 52 jurisdictions,
 * and rich strategic guidance from the production database.
 */

import { Router } from 'express';
import { db } from '@hole-foundation/transparency-database/db';
import {
  jurisdictions,
  statuteTexts,
  rightsOfAccess,
  wikiJurisdictionPages,
} from '@hole-foundation/transparency-database';
import { eq, and, sql as drizzleSql, desc, asc } from 'drizzle-orm';

const router = Router();

// ============================================================================
// JURISDICTIONS
// ============================================================================

/**
 * GET /api/v2/transparency/jurisdictions
 * Get all 52 jurisdictions with their rights counts
 */
router.get('/jurisdictions', async (req, res) => {
  try {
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

    res.json(enriched);
  } catch (error) {
    console.error('Error fetching jurisdictions:', error);
    res.status(500).json({ error: 'Failed to fetch jurisdictions' });
  }
});

/**
 * GET /api/v2/transparency/jurisdiction/:code
 * Get detailed info for a specific jurisdiction
 */
router.get('/jurisdiction/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const jurisdictionId = code.toLowerCase();

    const jurisdiction = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!jurisdiction.length) {
      return res.status(404).json({ error: 'Jurisdiction not found' });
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

    res.json({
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
    res.status(500).json({ error: 'Failed to fetch jurisdiction' });
  }
});

// ============================================================================
// RIGHTS OF ACCESS - THE GOLD!
// ============================================================================

/**
 * GET /api/v2/transparency/rights/:code
 * Get ALL rights for a jurisdiction with strategic guidance
 */
router.get('/rights/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const { category, priority } = req.query;
    const jurisdictionId = code.toLowerCase();

    const conditions = [eq(rightsOfAccess.jurisdictionId, jurisdictionId)];

    if (category) {
      conditions.push(eq(rightsOfAccess.rightCategory, category as string));
    }
    if (priority) {
      conditions.push(eq(rightsOfAccess.priority, priority as string));
    }

    const rights = await db
      .select()
      .from(rightsOfAccess)
      .where(and(...conditions))
      .orderBy(
        // Order by priority (critical first), then category
        desc(rightsOfAccess.priority),
        asc(rightsOfAccess.rightCategory)
      );

    res.json({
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
    res.status(500).json({ error: 'Failed to fetch rights' });
  }
});

/**
 * GET /api/v2/transparency/rights/:code/:rightId
 * Get FULL details for a specific right (includes all strategic guidance)
 */
router.get('/rights/:code/:rightId', async (req, res) => {
  try {
    const { rightId } = req.params;

    const right = await db
      .select()
      .from(rightsOfAccess)
      .where(eq(rightsOfAccess.id, rightId))
      .limit(1);

    if (!right.length) {
      return res.status(404).json({ error: 'Right not found' });
    }

    res.json(right[0]);
  } catch (error) {
    console.error('Error fetching right details:', error);
    res.status(500).json({ error: 'Failed to fetch right details' });
  }
});

/**
 * GET /api/v2/transparency/rights-by-category/:code/:category
 * Get rights filtered by category (e.g., "timeliness_rights", "fee_waiver")
 */
router.get('/rights-by-category/:code/:category', async (req, res) => {
  try {
    const { code, category } = req.params;
    const jurisdictionId = code.toLowerCase();

    const rights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, category)
        )
      )
      .orderBy(desc(rightsOfAccess.priority));

    res.json({
      jurisdictionId,
      category,
      totalRights: rights.length,
      rights,
    });
  } catch (error) {
    console.error('Error fetching rights by category:', error);
    res.status(500).json({ error: 'Failed to fetch rights by category' });
  }
});

/**
 * GET /api/v2/transparency/critical-rights/:code
 * Get CRITICAL priority rights (most important for requesters)
 */
router.get('/critical-rights/:code', async (req, res) => {
  try {
    const { code } = req.params;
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

    res.json({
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
    res.status(500).json({ error: 'Failed to fetch critical rights' });
  }
});

// ============================================================================
// FOIA GENERATOR SUPPORT
// ============================================================================

/**
 * GET /api/v2/transparency/foia-context/:code
 * Get comprehensive context for FOIA request generation
 * This provides everything needed to generate a strategic FOIA request
 */
router.get('/foia-context/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const jurisdictionId = code.toLowerCase();

    // Get jurisdiction
    const jurisdiction = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!jurisdiction.length) {
      return res.status(404).json({ error: 'Jurisdiction not found' });
    }

    // Get timeliness rights (response deadlines)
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

    // Get fee waiver rights
    const feeWaiverRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'fee_waiver')
        )
      );

    // Get appeal rights
    const appealRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'appeal_rights')
        )
      );

    // Get enhanced access rights (segregability, etc.)
    const enhancedAccessRights = await db
      .select()
      .from(rightsOfAccess)
      .where(
        and(
          eq(rightsOfAccess.jurisdictionId, jurisdictionId),
          eq(rightsOfAccess.rightCategory, 'enhanced_access')
        )
      );

    res.json({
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
    res.status(500).json({ error: 'Failed to fetch FOIA context' });
  }
});

// ============================================================================
// WIKI SUPPORT
// ============================================================================

/**
 * GET /api/v2/transparency/wiki/:code
 * Get pre-composed wiki page for a jurisdiction
 */
router.get('/wiki/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const jurisdictionId = code.toLowerCase();

    const wikiPage = await db
      .select()
      .from(wikiJurisdictionPages)
      .where(eq(wikiJurisdictionPages.jurisdictionId, jurisdictionId))
      .limit(1);

    if (!wikiPage.length) {
      return res.status(404).json({ error: 'Wiki page not found' });
    }

    res.json(wikiPage[0]);
  } catch (error) {
    console.error('Error fetching wiki page:', error);
    res.status(500).json({ error: 'Failed to fetch wiki page' });
  }
});

// ============================================================================
// STATUTE TEXT
// ============================================================================

/**
 * GET /api/v2/transparency/statute/:code
 * Get full statute text for a jurisdiction
 */
router.get('/statute/:code', async (req, res) => {
  try {
    const { code } = req.params;
    const jurisdictionId = code.toLowerCase();

    const statute = await db
      .select()
      .from(statuteTexts)
      .where(eq(statuteTexts.jurisdictionId, jurisdictionId))
      .limit(1);

    if (!statute.length) {
      return res.status(404).json({ error: 'Statute text not found' });
    }

    res.json(statute[0]);
  } catch (error) {
    console.error('Error fetching statute:', error);
    res.status(500).json({ error: 'Failed to fetch statute text' });
  }
});

export default router;
