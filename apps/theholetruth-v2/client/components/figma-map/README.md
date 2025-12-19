# Figma Map Integration

Beautiful custom US map exported from Figma with bouncy spring animations.

## 🎯 Current Status

✅ **Complete:**
- Figma SVG paths copied from V1 production
- InteractiveMap component ready
- State mappings file structure created
- MappingHelper tool built
- Integration with TransparencyMap page prepared

🚧 **Pending:**
- **Map all 50 states** from Figma path IDs to state codes
- Test with live Neon data
- Deploy to production

## 📁 Files

```
figma-map/
├── InteractiveMap.tsx      # Main Figma map component with animations
├── USMap.tsx               # Alternative simpler map (backup)
├── svg-paths.ts            # All SVG path data from Figma (124 paths)
├── state-mappings.ts       # Path ID → State code mapping (INCOMPLETE)
├── MappingHelper.tsx       # Interactive tool to build mappings
└── README.md               # This file
```

## 🔧 How to Build the State Mappings

The Figma export uses auto-generated path IDs like `p2fa1ab80` instead of state codes like `TX`. We need to map all 50 states manually by visual identification.

### Option 1: Interactive Mapping Tool (Recommended)

1. **Enable the MappingHelper** in `TransparencyMap.tsx`:
   ```typescript
   // Uncomment this line:
   import { MappingHelper } from "@/components/figma-map/MappingHelper";

   // Replace <InteractiveUSMap /> with:
   <MappingHelper />
   ```

2. **Start the dev server:**
   ```bash
   cd apps/foundation-v2
   pnpm dev
   ```

3. **Open the transparency map:**
   ```
   http://localhost:8082/transparency-map
   ```

4. **Map each state:**
   - Click a state on the map (left side)
   - The state will highlight in green
   - Select the corresponding state code from dropdown (right side)
   - Click "Assign"
   - Repeat for all 50 states

5. **Copy the generated code:**
   - Click "Copy Code" button
   - Paste into `state-mappings.ts` to replace the empty object

6. **Cleanup:**
   - Comment out `<MappingHelper />`
   - Uncomment `<InteractiveMap />`
   - Test the map with live data

### Option 2: Manual Mapping (Alternative)

If you prefer to map states manually:

1. **Enable click alerts** in `InteractiveMap.tsx` (already configured)

2. **Run the app** and click each state

3. **Note the path ID** from the alert

4. **Visually identify** which state it is

5. **Add to `state-mappings.ts`:**
   ```typescript
   export const pathToStateCode: Record<string, string> = {
     p2fa1ab80: "TX",  // Texas (example)
     p2232f500: "CA",  // California (example)
     // ... add all 50
   };
   ```

## 🎨 Features

### Bouncy Spring Animations
```typescript
whileHover={{
  fill: "#5F648E",
  scale: 1.02,
  transition: {
    type: "spring",
    stiffness: 400,  // High stiffness for quick response
    damping: 10      // Low damping for bouncy feel
  }
}}
```

### Brand Colors
- **Background:** `#172144` (brand-martinique)
- **States:** `#F9F9F4` (brand-alabaster)
- **Hover:** `#5F648E` (brand-purple)
- **Stroke:** `#172144`

### Federal Jurisdiction Layer
Clever "donut" shape with state-shaped holes:
- Clicking background → Federal FOIA
- Clicking states → State-specific data

## 🔌 Integration with Neon API

Once the mapping is complete, the Figma map will:

1. **Receive state data** from `/api/transparency/jurisdictions`
2. **Display hover tooltips** with state names from Neon
3. **Show detailed modals** with statute citations, response times, etc.
4. **Navigate to wiki pages** on click
5. **Update in real-time** without redeployment

### Data Flow
```
User clicks Texas on Figma map
        ↓
pathId "p2fa1ab80" → State code "TX"
        ↓
stateData["TX"] from Neon API
        ↓
Display: "Texas Public Information Act"
         "Tex. Gov't Code § 552.001"
         "5-10 business days"
```

## 📦 Why 124 Paths?

The Figma export has 124 paths instead of 50 because it includes:
- **50 main states**
- **Alaska pieces** (multiple islands)
- **Hawaii pieces** (multiple islands)
- **Territories** (Puerto Rico, Virgin Islands, etc.)
- **Lake regions**
- **Coastal details**

**You only need to map the 50 main states.** The MappingHelper will highlight mapped vs unmapped paths to help you identify which are the main states.

## 🚀 Next Steps

### Immediate (This Session)
1. [ ] Run MappingHelper
2. [ ] Map all 50 states
3. [ ] Update state-mappings.ts
4. [ ] Test Figma map with live Neon data

### Future Enhancements
1. [ ] Add state name tooltips on hover
2. [ ] Add animated transitions between states
3. [ ] Zoom controls for detailed view
4. [ ] Mobile-responsive touch interactions
5. [ ] Accessibility improvements (keyboard navigation)

## 💡 Tips

**Fastest mapping approach:**
1. Start with large, easy-to-identify states (TX, CA, FL, AK)
2. Work geographically (West Coast → East Coast)
3. Use dropdown to filter remaining states
4. Green = mapped, white = unmapped, yellow = selected

**If you get stuck:**
- The MappingHelper shows total paths vs mapped
- Unmapped count decreases as you assign states
- You can click "Copy Code" at any time to save progress

## 🎉 Benefits Over Simple Map

**Before (InteractiveUSMap):**
- Static SVG shapes
- Basic rectangle states
- No animations
- Limited visual appeal

**After (Figma Map):**
- ✨ Precise state boundaries from Figma
- 💫 Bouncy spring animations
- 🎨 Professional brand colors
- 🖱️ Smooth hover effects
- 📱 Better mobile experience
- ✅ Same live Neon data

---

**Ready to start?** Uncomment `<MappingHelper />` in TransparencyMap.tsx and map those states! 🗺️
