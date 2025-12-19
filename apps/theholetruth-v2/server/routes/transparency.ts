import { Router } from 'express';
import { db } from '../db/index';
import { jurisdictions, statuteTexts } from '../db/schema-transparency';
import { eq } from 'drizzle-orm';

const router = Router();

/**
 * GET /api/transparency/jurisdictions
 * Fetch all jurisdictions for the transparency map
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
        population: jurisdictions.population,
        capitalCity: jurisdictions.capitalCity,
        officialWebsite: jurisdictions.officialWebsite,
      })
      .from(jurisdictions)
      .where(eq(jurisdictions.isActive, true));

    // Transform to match transparency map format
    const transformedData = allJurisdictions.reduce((acc, jurisdiction) => {
      // Use shortName (e.g., "TX") or fallback to first 2 letters of ID
      const code = jurisdiction.shortName || jurisdiction.id.toUpperCase().slice(0, 2);

      acc[code] = {
        name: jurisdiction.name,
        code: code,
        statuteName: jurisdiction.statuteName || 'Public Information Act',
        statuteCitation: jurisdiction.statuteCitation || 'N/A',
        population: jurisdiction.population || 0,
        capitalCity: jurisdiction.capitalCity || '',
        officialWebsite: jurisdiction.officialWebsite || '',
        // TODO: Enrich with data from other tables
        responseTime: '5-10 business days',
        exemptions: 8,
      };

      return acc;
    }, {} as Record<string, any>);

    res.json(transformedData);
  } catch (error) {
    console.error('Error fetching jurisdictions:', error);
    res.status(500).json({ error: 'Failed to fetch jurisdiction data' });
  }
});

/**
 * GET /api/transparency/jurisdiction/:code
 * Fetch detailed information for a specific jurisdiction
 */
router.get('/jurisdiction/:code', async (req, res) => {
  try {
    const { code } = req.params;

    // Convert state code to jurisdiction ID (e.g., "TX" -> "texas")
    const jurisdictionId = code.toLowerCase();

    const jurisdiction = await db
      .select()
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!jurisdiction.length) {
      return res.status(404).json({ error: 'Jurisdiction not found' });
    }

    const data = jurisdiction[0];

    res.json({
      id: data.id,
      name: data.name,
      shortName: data.shortName,
      type: data.type,
      statuteName: data.statuteName,
      statuteCitation: data.statuteCitation,
      population: data.population,
      capitalCity: data.capitalCity,
      officialWebsite: data.officialWebsite,
      // TODO: Enrich with data from other tables
      responseTime: '5-10 business days',
      exemptions: [],
      processingRequirements: {},
      feesAndCosts: {},
    });
  } catch (error) {
    console.error('Error fetching jurisdiction:', error);
    res.status(500).json({ error: 'Failed to fetch jurisdiction data' });
  }
});

/**
 * GET /api/transparency/statute/:code
 * Fetch full statute text for a jurisdiction
 */
router.get('/statute/:code', async (req, res) => {
  try {
    const { code } = req.params;

    // Convert state code to jurisdiction ID (e.g., "TX" -> "texas")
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
      return res.status(404).json({ error: 'Statute text not found' });
    }

    res.json(statute[0]);
  } catch (error) {
    console.error('Error fetching statute text:', error);
    res.status(500).json({ error: 'Failed to fetch statute text' });
  }
});

export default router;
