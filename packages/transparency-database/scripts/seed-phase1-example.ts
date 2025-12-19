/**
 * Phase 1 Data Seeder - Example Data
 *
 * This script demonstrates how to populate the Phase 1 tables with sample data.
 * Use this as a template for importing real data from verified sources.
 *
 * Usage:
 *   pnpm exec tsx scripts/seed-phase1-example.ts
 */

import { db } from '../src/db';
import {
  jurisdictions,
  processingRequirements,
  exemptions,
  feeStructures,
  appealProcesses,
} from '../src/schema';

/**
 * Example: Texas Public Information Act Data
 * All data should be verified from official sources before production use
 */
async function seedTexasExample() {
  console.log('🌱 Seeding Texas example data...');

  // 1. Processing Requirements
  await db.insert(processingRequirements).values({
    jurisdictionId: 'texas',
    initialResponseDays: 10,
    responseUnit: 'business_days',
    responseDescription:
      'Agency must respond within 10 business days from receipt of request',
    extensionAllowed: true,
    extensionMaxDays: 10,
    extensionConditions: 'If additional time needed to gather records or consult with AG',
    agReviewAllowed: true,
    agReviewTimeline: 'AG must issue opinion within 10 business days of request for opinion',
    productionDeadlineDays: null, // Varies based on AG decision
    productionDeadlineUnit: 'business_days',
    expeditedAvailable: false,
    expeditedCriteria: null,
    expeditedTimeline: null,
    responseTimeStatute: 'Tex. Gov't Code § 552.275',
    extensionStatute: 'Tex. Gov't Code § 552.302',
    verifiedDate: new Date(),
    verifiedSource: 'https://statutes.capitol.texas.gov/',
  });

  console.log('  ✓ Processing requirements');

  // 2. Exemptions (sample of major categories)
  const texasExemptions = [
    {
      jurisdictionId: 'texas',
      category: 'Personal Privacy',
      subcategory: 'Personnel Files',
      citation: 'Tex. Gov't Code § 552.102',
      description:
        'Information in personnel files, the disclosure of which would constitute a clearly unwarranted invasion of personal privacy',
      scope: 'moderate',
      isMandatory: false,
      hasBalancingTest: true,
      balancingTestDescription:
        'Balance privacy interest against public interest in disclosure',
      hasPublicInterestOverride: true,
      publicInterestCriteria:
        'Public interest in disclosure outweighs privacy interest',
      leadingCases: JSON.stringify([
        'Indus. Found. of the S. v. Tex. Indus. Accident Bd., 540 S.W.2d 668 (Tex. 1976)',
      ]),
    },
    {
      jurisdictionId: 'texas',
      category: 'Law Enforcement',
      subcategory: 'Ongoing Investigation',
      citation: 'Tex. Gov't Code § 552.108',
      description: 'Information related to detection, investigation, or prosecution of crime',
      scope: 'broad',
      isMandatory: false,
      hasBalancingTest: true,
      balancingTestDescription:
        'Balance law enforcement need for confidentiality against public interest',
      hasPublicInterestOverride: true,
      publicInterestCriteria: 'Public interest outweighs law enforcement interest',
      leadingCases: JSON.stringify([]),
    },
    {
      jurisdictionId: 'texas',
      category: 'Attorney-Client Privilege',
      subcategory: 'Legal Communications',
      citation: 'Tex. Gov't Code § 552.107',
      description: 'Information subject to attorney-client privilege',
      scope: 'narrow',
      isMandatory: true,
      hasBalancingTest: false,
      balancingTestDescription: null,
      hasPublicInterestOverride: false,
      publicInterestCriteria: null,
      leadingCases: JSON.stringify([]),
    },
    {
      jurisdictionId: 'texas',
      category: 'Trade Secrets',
      subcategory: 'Commercial Information',
      citation: 'Tex. Gov't Code § 552.110',
      description: 'Trade secrets and commercial or financial information',
      scope: 'moderate',
      isMandatory: false,
      hasBalancingTest: true,
      balancingTestDescription: 'Balance competitive harm against public interest',
      hasPublicInterestOverride: true,
      publicInterestCriteria: 'Information concerns government contractor performance',
      leadingCases: JSON.stringify([]),
    },
  ];

  await db.insert(exemptions).values(texasExemptions);
  console.log(`  ✓ ${texasExemptions.length} exemption categories`);

  // 3. Fee Structure
  await db.insert(feeStructures).values({
    jurisdictionId: 'texas',
    searchFeeAllowed: false,
    searchFeeAmount: null,
    searchFeeNotes:
      'No charge for time spent by personnel in searching for, retrieving, or processing records (labor costs)',
    copyFeePerPage: '0.10',
    copyFeeNotes: 'Standard paper copies: $0.10 per page',
    electronicFee: null,
    electronicFeeNotes: 'Cost of electronic medium plus labor',
    certificationFee: null,
    otherFees: JSON.stringify({
      overheadNote: 'Cannot charge overhead costs',
      actualCosts: 'Only actual costs for materials and supplies',
    }),
    feeWaiverAvailable: true,
    feeWaiverCriteria: 'If release of information primarily benefits the general public',
    feeWaiverStatute: 'Tex. Gov't Code § 552.267',
    publicInterestReduction: true,
    publicInterestCriteria:
      'Information primarily benefits the public or a scholar conducting research',
    indigencyWaiverAvailable: false,
    indigencyWaiverCriteria: null,
    maximumFee: null,
    feeEstimateRequired: true,
    feeStatute: 'Tex. Gov't Code § 552.261-.2615',
    waiverStatute: 'Tex. Gov't Code § 552.267',
    verifiedDate: new Date(),
    verifiedSource: 'https://statutes.capitol.texas.gov/',
  });

  console.log('  ✓ Fee structure');

  // 4. Appeal Process
  await db.insert(appealProcesses).values({
    jurisdictionId: 'texas',
    internalAppealAvailable: false,
    internalAppealDeadlineDays: null,
    internalAppealAuthority: null,
    internalAppealProcess: 'No formal internal appeal; go directly to AG',
    externalAppealBody: 'Texas Attorney General',
    externalAppealDeadlineDays: null,
    externalAppealFeeRequired: false,
    externalAppealFee: null,
    judicialAppealDeadlineDays: 180,
    judicialAppealVenue: 'Travis County District Court or county of requester',
    inCameraReviewAvailable: true,
    attorneyFeesAvailable: true,
    attorneyFeesCriteria:
      'If requester substantially prevails and governmental body failed to reasonably rely on AG opinion',
    attorneyFeesStatute: 'Tex. Gov't Code § 552.323',
    burdenOfProof: 'agency',
    standardOfReview: 'de novo',
    appealDecisionDeadlineDays: null,
    appealStatute: 'Tex. Gov't Code § 552.321-.3245',
    verifiedDate: new Date(),
    verifiedSource: 'https://statutes.capitol.texas.gov/',
  });

  console.log('  ✓ Appeal process');
  console.log('');
  console.log('✅ Texas example data seeded successfully!');
}

/**
 * Example: Federal FOIA Data
 */
async function seedFederalExample() {
  console.log('🌱 Seeding Federal FOIA example data...');

  await db.insert(processingRequirements).values({
    jurisdictionId: 'federal',
    initialResponseDays: 20,
    responseUnit: 'business_days',
    responseDescription: 'Agency must respond within 20 business days from receipt',
    extensionAllowed: true,
    extensionMaxDays: 10,
    extensionConditions: 'Unusual circumstances (scattered records, voluminous, consultation)',
    agReviewAllowed: false,
    agReviewTimeline: null,
    productionDeadlineDays: null,
    productionDeadlineUnit: null,
    expeditedAvailable: true,
    expeditedCriteria:
      'Compelling need: urgency to inform public about government activity, or immediate threat to life/safety',
    expeditedTimeline: 'Decision on expedited processing within 10 calendar days',
    responseTimeStatute: '5 U.S.C. § 552(a)(6)(A)',
    extensionStatute: '5 U.S.C. § 552(a)(6)(B)',
    verifiedDate: new Date(),
    verifiedSource: 'https://uscode.house.gov/',
  });

  console.log('  ✓ Processing requirements');

  const federalExemptions = [
    {
      jurisdictionId: 'federal',
      category: 'National Security',
      subcategory: 'Classified Information',
      citation: '5 U.S.C. § 552(b)(1)',
      description:
        'Information specifically authorized under executive order to be kept secret in interest of national defense or foreign policy',
      scope: 'broad',
      isMandatory: true,
      hasBalancingTest: false,
      balancingTestDescription: null,
      hasPublicInterestOverride: false,
      publicInterestCriteria: null,
      leadingCases: JSON.stringify([]),
    },
    {
      jurisdictionId: 'federal',
      category: 'Personnel Privacy',
      subcategory: 'Personnel Files',
      citation: '5 U.S.C. § 552(b)(6)',
      description:
        'Personnel and medical files and similar files, disclosure of which would constitute clearly unwarranted invasion of personal privacy',
      scope: 'moderate',
      isMandatory: false,
      hasBalancingTest: true,
      balancingTestDescription: 'Balance privacy interest against public interest in disclosure',
      hasPublicInterestOverride: true,
      publicInterestCriteria: 'Public interest in disclosure outweighs privacy interest',
      leadingCases: JSON.stringify(['Department of State v. Washington Post, 456 U.S. 595 (1982)']),
    },
  ];

  await db.insert(exemptions).values(federalExemptions);
  console.log(`  ✓ ${federalExemptions.length} exemption categories`);

  await db.insert(feeStructures).values({
    jurisdictionId: 'federal',
    searchFeeAllowed: true,
    searchFeeAmount: null,
    searchFeeNotes: 'Search fees vary by requester category',
    copyFeePerPage: '0.10',
    copyFeeNotes: 'Standard paper copies: $0.10 per page',
    electronicFee: null,
    electronicFeeNotes: 'Direct costs of electronic production',
    certificationFee: null,
    otherFees: JSON.stringify({
      categories: {
        commercial: 'Search + duplication + review',
        media: 'Duplication only (first 100 pages free)',
        educational: 'Duplication only (first 100 pages free)',
        other: 'Search + duplication (first 2 hours + 100 pages free)',
      },
    }),
    feeWaiverAvailable: true,
    feeWaiverCriteria:
      'Disclosure likely to contribute significantly to public understanding of government operations',
    feeWaiverStatute: '5 U.S.C. § 552(a)(4)(A)(iii)',
    publicInterestReduction: true,
    publicInterestCriteria: 'Information benefits general public, not requester',
    indigencyWaiverAvailable: true,
    indigencyWaiverCriteria: 'Inability to pay fees',
    maximumFee: null,
    feeEstimateRequired: false,
    feeStatute: '5 U.S.C. § 552(a)(4)(A)',
    waiverStatute: '5 U.S.C. § 552(a)(4)(A)(iii)',
    verifiedDate: new Date(),
    verifiedSource: 'https://uscode.house.gov/',
  });

  console.log('  ✓ Fee structure');

  await db.insert(appealProcesses).values({
    jurisdictionId: 'federal',
    internalAppealAvailable: true,
    internalAppealDeadlineDays: 90,
    internalAppealAuthority: 'Agency head or designee',
    internalAppealProcess: 'Administrative appeal within agency',
    externalAppealBody: null,
    externalAppealDeadlineDays: null,
    externalAppealFeeRequired: false,
    externalAppealFee: null,
    judicialAppealDeadlineDays: null,
    judicialAppealVenue: 'U.S. District Court',
    inCameraReviewAvailable: true,
    attorneyFeesAvailable: true,
    attorneyFeesCriteria:
      'If requester substantially prevails and complainant shows entitlement under fee-shifting statute',
    attorneyFeesStatute: '5 U.S.C. § 552(a)(4)(E)',
    burdenOfProof: 'agency',
    standardOfReview: 'de novo',
    appealDecisionDeadlineDays: 20,
    appealStatute: '5 U.S.C. § 552(a)(6)(A)',
    verifiedDate: new Date(),
    verifiedSource: 'https://uscode.house.gov/',
  });

  console.log('  ✓ Appeal process');
  console.log('');
  console.log('✅ Federal example data seeded successfully!');
}

/**
 * Main seeder function
 */
async function main() {
  console.log('');
  console.log('========================================');
  console.log('Phase 1 Data Seeder');
  console.log('========================================');
  console.log('');

  try {
    // Seed example jurisdictions
    await seedTexasExample();
    await seedFederalExample();

    console.log('');
    console.log('========================================');
    console.log('All example data seeded successfully!');
    console.log('========================================');
    console.log('');
    console.log('Next steps:');
    console.log('1. Verify data accuracy from official sources');
    console.log('2. Add remaining 49 jurisdictions');
    console.log('3. Test API endpoints:');
    console.log('   - GET /api/transparency/jurisdictions');
    console.log('   - GET /api/transparency/jurisdiction/TX');
    console.log('   - GET /api/transparency/exemptions/TX');
    console.log('   - GET /api/transparency/fees/TX');
    console.log('   - GET /api/transparency/appeals/TX');
    console.log('   - GET /api/transparency/processing/TX');
    console.log('');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
}

// Run seeder
main();
