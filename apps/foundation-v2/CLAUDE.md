# Foundation-v2 Project Guide

**Site**: theholefoundation.org
**Purpose**: Corporate and marketing website
**Framework**: Vite + React + TypeScript
**Port**: 8082

---

## 🚨 CRITICAL: Site Roles and Boundaries

**This is theholefoundation.org - The Corporate Site**

### WHAT BELONGS HERE ✅

- Mission and vision statements
- Team bios and organizational structure
- Funding information and donor relations
- High-level project showcases
- Preview/teaser versions of tools (map in preview mode)
- Corporate communications and updates

### WHAT DOES NOT BELONG HERE ❌

- Full transparency tools (complete wiki, FOIA generator, detailed map)
- User-facing functionality and tools
- Detailed legal information and statute analysis
- Request generation or tracking
- User dashboards or account management

### GOLDEN RULE 🎯

**Any tool interaction should redirect users to theholetruth.org**

This site exists to explain our mission and funnel interested users to theholetruth.org where they can actually **use** the tools we describe.

### Preview-Mode Features

**Map on Foundation**:
- Shows beautiful interactive US map with hover/bounce animations
- Click state → modal displays with basic info (state name, statute name)
- Modal shows: "📍 Visit TheHoleTruth.org for full details"
- Buttons in modal link to:
  - `https://theholetruth.org/wiki/{state}` - Full wiki page
  - `https://theholetruth.org/foia-generator` - FOIA generation
- No detailed rights information on foundation
- No full wiki content on foundation

**Navigation Links**:
- Transparency Map: `/transparency-map` (preview mode - OK to keep)
- Wiki: External link to `https://theholetruth.org/wiki`
- FOIA Generator: External link to `https://theholetruth.org/foia-generator`

### Architecture

**Monorepo Strategy**:
- Shared authentication (`@hole/shared`)
- Shared database (`@hole-foundation/transparency-database`)
- Shared components (`@hole/tailgrids-components`)
- BUT: Distinct purposes (corporate vs tools)

**Why This Matters**:
- Foundation = Attract donors, explain mission, build credibility
- TheHoleTruth = Serve public, provide tools, deliver value
- Users flow: Foundation (learn about us) → TheHoleTruth (use our tools)

---

## Project Structure

```
apps/foundation-v2/
├── CLAUDE.md              # This file
├── client/
│   ├── pages/
│   │   ├── Index.tsx               # Homepage
│   │   ├── Mission.tsx             # Mission page
│   │   ├── WhoWeAre.tsx            # Team page
│   │   ├── Funding.tsx             # Donor info
│   │   └── TransparencyMap.tsx     # PREVIEW-MODE map
│   ├── components/
│   │   ├── Navigation.tsx          # Main nav
│   │   ├── Footer.tsx              # Footer
│   │   └── figma-map/
│   │       ├── InteractiveMap.tsx  # Map component
│   │       └── StateModal.tsx      # PREVIEW modal with redirects
│   └── App.tsx
└── server/
    ├── index.ts
    └── routes/                     # Minimal API for preview data
```

---

## Development Workflow

### Start Development Server

```bash
cd apps/foundation-v2
pnpm dev

# Runs on http://localhost:8082
```

### Preview Mode Map Testing

1. Visit http://localhost:8082/transparency-map
2. Hover over states → see animations
3. Click state → modal appears
4. Verify modal shows "Visit TheHoleTruth.org" banner
5. Click "View on TheHoleTruth.org" → should link to theholetruth.org

### Deployment

```bash
# Build
pnpm build

# Deploy to Cloudflare Pages
wrangler pages deploy dist/spa --project-name foundation-v2-dev
```

---

## Key Reminders for Claude

1. **Never add full tools** to this site - they belong on theholetruth.org
2. **Always redirect** tool interactions to theholetruth.org
3. **Keep content corporate-focused** - mission, team, funding
4. **Preview features are OK** - as long as they funnel to theholetruth.org
5. **Share infrastructure** - same auth, database, components - but distinct purposes

---

**Sister Site**: See `apps/theholetruth-v2/CLAUDE.md` for the tools site

**Root Guide**: See `/CLAUDE.md` for environment-wide configuration
