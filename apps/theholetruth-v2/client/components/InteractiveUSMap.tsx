import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface StateData {
  name: string;
  code: string;
  responseTime: string;
  exemptions: number;
  successRate: number;
}

interface InteractiveUSMapProps {
  stateData: Record<string, StateData>;
  hoveredState: string | null;
  selectedState: StateData | null;
  onStateHover: (stateCode: string | null) => void;
  onStateClick: (state: StateData) => void;
  onFederalClick: () => void;
}

// State coordinates for positioning text labels on the SVG
const stateCoordinates: Record<string, { x: number; y: number }> = {
  WA: { x: 85, y: 120 },
  OR: { x: 85, y: 190 },
  CA: { x: 85, y: 270 },
  NV: { x: 150, y: 225 },
  ID: { x: 150, y: 130 },
  UT: { x: 210, y: 190 },
  AZ: { x: 230, y: 310 },
  WY: { x: 280, y: 115 },
  MT: { x: 280, y: 65 },
  CO: { x: 320, y: 190 },
  NM: { x: 320, y: 270 },
  ND: { x: 585, y: 65 },
  SD: { x: 585, y: 115 },
  NE: { x: 495, y: 115 },
  KS: { x: 495, y: 190 },
  OK: { x: 405, y: 190 },
  TX: { x: 420, y: 290 },
  MN: { x: 670, y: 100 },
  IA: { x: 670, y: 185 },
  MO: { x: 670, y: 255 },
  AR: { x: 585, y: 265 },
  LA: { x: 670, y: 325 },
  MS: { x: 745, y: 255 },
  TN: { x: 760, y: 185 },
  KY: { x: 845, y: 185 },
  IN: { x: 800, y: 130 },
  IL: { x: 780, y: 165 },
  MI: { x: 845, y: 115 },
  WI: { x: 800, y: 120 },
  OH: { x: 905, y: 115 },
  PA: { x: 945, y: 115 },
  NY: { x: 945, y: 65 },
  VT: { x: 975, y: 85 },
  NH: { x: 1005, y: 85 },
  ME: { x: 1035, y: 100 },
  MA: { x: 1035, y: 145 },
  RI: { x: 1025, y: 185 },
  CT: { x: 1000, y: 190 },
  NJ: { x: 975, y: 145 },
  DE: { x: 965, y: 160 },
  MD: { x: 955, y: 175 },
  VA: { x: 905, y: 185 },
  WV: { x: 880, y: 165 },
  NC: { x: 915, y: 255 },
  SC: { x: 945, y: 255 },
  GA: { x: 845, y: 255 },
  FL: { x: 915, y: 335 },
  AL: { x: 795, y: 320 },
  HI: { x: 50, y: 480 },
  AK: { x: 120, y: 480 },
};

// Simplified state polygons - approximate boundaries
const statePolygons: Record<string, string> = {
  WA: "M50,80 L120,80 L120,150 L50,150 Z",
  OR: "M50,150 L120,150 L120,220 L50,220 Z",
  CA: "M50,220 L120,220 L120,350 L50,350 Z",
  ID: "M120,80 L180,180 L180,180 L120,180 Z",
  NV: "M120,180 L180,180 L180,270 L120,270 Z",
  UT: "M180,150 L240,230 L240,230 L180,230 Z",
  WY: "M240,80 L320,150 L320,150 L240,150 Z",
  MT: "M240,50 L320,80 L320,80 L240,80 Z",
  CO: "M280,150 L360,230 L360,230 L280,230 Z",
  NM: "M280,230 L360,310 L360,310 L280,310 Z",
  AZ: "M180,270 L280,350 L280,350 L180,350 Z",
  ND: "M540,50 L630,80 L630,80 L540,80 Z",
  SD: "M540,80 L630,150 L630,150 L540,150 Z",
  NE: "M450,80 L540,150 L540,150 L450,150 Z",
  KS: "M450,150 L540,230 L540,230 L450,230 Z",
  OK: "M360,150 L450,230 L450,230 L360,230 Z",
  TX: "M360,230 L480,350 L480,350 L360,350 Z",
  MN: "M630,50 L710,150 L710,150 L630,150 Z",
  IA: "M630,150 L710,220 L710,220 L630,220 Z",
  MO: "M630,220 L710,290 L710,290 L630,290 Z",
  AR: "M540,230 L630,300 L630,300 L540,300 Z",
  LA: "M630,290 L710,360 L710,360 L630,360 Z",
  MS: "M710,220 L780,290 L780,290 L710,290 Z",
  TN: "M710,150 L810,220 L810,220 L710,220 Z",
  KY: "M810,150 L880,220 L880,220 L810,220 Z",
  IN: "M780,100 L850,150 L850,150 L780,150 Z",
  IL: "M720,140 L800,200 L800,200 L720,200 Z",
  MI: "M810,80 L880,150 L880,150 L810,150 Z",
  WI: "M760,80 L840,150 L840,150 L760,150 Z",
  OH: "M880,80 L930,150 L930,150 L880,150 Z",
  PA: "M930,80 L960,150 L960,150 L930,150 Z",
  NY: "M930,50 L960,80 L960,80 L930,80 Z",
  VT: "M960,50 L990,120 L990,120 L960,120 Z",
  NH: "M990,50 L1020,120 L1020,120 L990,120 Z",
  ME: "M1020,50 L1050,150 L1050,150 L1020,150 Z",
  MA: "M1020,120 L1050,170 L1050,170 L1020,170 Z",
  RI: "M1010,170 L1040,200 L1040,200 L1010,200 Z",
  CT: "M990,170 L1010,210 L1010,210 L990,210 Z",
  NJ: "M960,120 L990,170 L990,170 L960,170 Z",
  DE: "M950,160 L975,200 L975,200 L950,200 Z",
  MD: "M940,170 L970,210 L970,210 L940,210 Z",
  VA: "M880,150 L930,220 L930,220 L880,220 Z",
  WV: "M840,140 L900,210 L900,210 L840,210 Z",
  NC: "M880,220 L950,290 L950,290 L880,290 Z",
  SC: "M930,220 L960,290 L960,290 L930,290 Z",
  GA: "M810,220 L880,290 L880,290 L810,290 Z",
  FL: "M880,290 L950,380 L950,380 L880,380 Z",
  AL: "M780,290 L810,350 L810,350 L780,350 Z",
  HI: "M20,470 L60,500 L60,500 L20,500 Z",
  AK: "M80,470 L140,500 L140,500 L80,500 Z",
};

export default function InteractiveUSMap({
  stateData,
  hoveredState,
  selectedState,
  onStateHover,
  onStateClick,
  onFederalClick,
}: InteractiveUSMapProps) {
  const navigate = useNavigate();

  const handleStateClick = (stateCode: string) => {
    const state = stateData[stateCode];
    if (state) {
      onStateClick(state);
      navigate(`/wiki/${stateCode.toLowerCase()}`);
    }
  };

  const allStateCodes = Object.keys(stateData);

  return (
    <div className="relative overflow-hidden rounded-lg bg-gray-50 cursor-pointer group">
      {/* SVG Map */}
      <svg
        viewBox="0 0 1100 520"
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Clickable Background for Federal FOIA */}
        <rect
          x="0"
          y="0"
          width="1100"
          height="520"
          fill="#f9f9f4"
          stroke="#000"
          strokeMiterlimit="10"
          onClick={onFederalClick}
          style={{ cursor: "pointer" }}
          onMouseEnter={(e) => e.currentTarget.setAttribute("fill", "#e5e5e0")}
          onMouseLeave={(e) => e.currentTarget.setAttribute("fill", "#f9f9f4")}
        />

        {/* State polygons with interactive hover effects */}
        {allStateCodes.map((stateCode) => {
          const coords = stateCoordinates[stateCode];
          const polygon = statePolygons[stateCode];

          if (!coords || !polygon) return null;

          const isHovered = hoveredState === stateCode;
          const isSelected = selectedState?.code === stateCode;

          return (
            <g
              key={stateCode}
              id={stateCode}
              onMouseEnter={() => onStateHover(stateCode)}
              onMouseLeave={() => onStateHover(null)}
              onClick={() => handleStateClick(stateCode)}
              className="cursor-pointer transition-all duration-200"
            >
              {/* State path */}
              <path
                d={polygon}
                fill={
                  isSelected ? "#2563eb" : isHovered ? "#3b82f6" : "#1e2221"
                }
                stroke={isHovered ? "#3b82f6" : "#fff"}
                strokeWidth={isHovered ? "2" : "1"}
                className="transition-all duration-200"
              />

              {/* State label */}
              <text
                x={coords.x}
                y={coords.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs font-bold fill-white pointer-events-none select-none"
                fontSize="11"
                fontFamily="Arial, sans-serif"
              >
                {stateCode}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Hover Overlay - Info Banner */}
      <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="bg-black/70 text-white px-3 py-2 rounded text-sm font-kepler font-bold">
          {hoveredState
            ? `Click to view ${stateData[hoveredState]?.name}`
            : "Click on any state to explore"}
        </div>
      </div>

      {/* State Information Tooltip */}
      {hoveredState && (
        <div className="absolute bottom-4 left-4 bg-gray-100 border border-brand-stroke rounded px-3 py-2 pointer-events-none shadow-md">
          <span className="text-brand-dark text-sm font-medium">
            {stateData[hoveredState]?.name}
          </span>
          <p className="text-brand-dark text-xs text-brand-gray mt-1">
            Response: {stateData[hoveredState]?.responseTime}
          </p>
        </div>
      )}

      {/* Selected State Badge */}
      {selectedState && (
        <div className="absolute top-4 left-4 bg-brand-azure text-white rounded px-3 py-2 pointer-events-none shadow-md">
          <span className="text-xs font-medium">
            Selected: {selectedState.name}
          </span>
        </div>
      )}
    </div>
  );
}
