/**
 * Transparency API v1 - LEGACY
 * Simple passthrough to existing database
 * For full features, use v2 endpoints at /api/v2/transparency
 */

import { Router } from 'express';
import { db } from '@hole-foundation/transparency-database/db';
import {
  jurisdictions,
  statuteTexts,
} from '@hole-foundation/transparency-database';
import { eq } from 'drizzle-orm';

const router = Router();

/**
 * GET /api/transparency/jurisdictions
 * Get all jurisdictions (legacy v1)
 */
router.get('/jurisdictions', async (req, res) => {
  try {
    const allJurisdictions = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.isActive, true));

    res.json(allJurisdictions);
  } catch (error) {
    console.error('Error fetching jurisdictions:', error);
    res.status(500).json({
      error: 'Failed to fetch jurisdiction data',
      suggestion: 'Try /api/v2/transparency/jurisdictions for enhanced data',
    });
  }
});

/**
 * GET /api/transparency/jurisdiction/:code
 * Get jurisdiction details (legacy v1)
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

    res.json(jurisdiction[0]);
  } catch (error) {
    console.error('Error fetching jurisdiction:', error);
    res.status(500).json({
      error: 'Failed to fetch jurisdiction data',
      suggestion: 'Try /api/v2/transparency/jurisdiction/' + req.params.code + ' for full data',
    });
  }
});

/**
 * GET /api/transparency/statute/:code
 * Get statute text (legacy v1)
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
