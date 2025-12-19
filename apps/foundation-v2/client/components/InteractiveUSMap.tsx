import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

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

// Approximate state center coordinates for positioning text labels
const stateCoordinates: Record<string, { x: number; y: number; scale: number }> = {
  WA: { x: 85, y: 120, scale: 1 },
  OR: { x: 85, y: 190, scale: 1 },
  CA: { x: 85, y: 270, scale: 1 },
  NV: { x: 150, y: 225, scale: 1 },
  ID: { x: 150, y: 130, scale: 1 },
  UT: { x: 210, y: 190, scale: 1 },
  AZ: { x: 230, y: 310, scale: 1 },
  WY: { x: 280, y: 115, scale: 1 },
  MT: { x: 280, y: 65, scale: 1 },
  CO: { x: 320, y: 190, scale: 1 },
  NM: { x: 320, y: 270, scale: 1 },
  ND: { x: 585, y: 65, scale: 1 },
  SD: { x: 585, y: 115, scale: 1 },
  NE: { x: 495, y: 115, scale: 1 },
  KS: { x: 495, y: 190, scale: 1 },
  OK: { x: 405, y: 190, scale: 1 },
  TX: { x: 420, y: 290, scale: 1 },
  MN: { x: 670, y: 100, scale: 1 },
  IA: { x: 670, y: 185, scale: 1 },
  MO: { x: 670, y: 255, scale: 1 },
  AR: { x: 585, y: 265, scale: 1 },
  LA: { x: 670, y: 325, scale: 1 },
  MS: { x: 745, y: 255, scale: 1 },
  TN: { x: 760, y: 185, scale: 1 },
  KY: { x: 845, y: 185, scale: 1 },
  IN: { x: 800, y: 130, scale: 1 },
  IL: { x: 780, y: 165, scale: 1 },
  MI: { x: 845, y: 115, scale: 1 },
  WI: { x: 800, y: 120, scale: 1 },
  OH: { x: 905, y: 115, scale: 1 },
  PA: { x: 945, y: 115, scale: 1 },
  NY: { x: 945, y: 65, scale: 1 },
  VT: { x: 975, y: 85, scale: 1 },
  NH: { x: 1005, y: 85, scale: 1 },
  ME: { x: 1035, y: 100, scale: 1 },
  MA: { x: 1035, y: 145, scale: 1 },
  RI: { x: 1025, y: 185, scale: 1 },
  CT: { x: 1000, y: 190, scale: 1 },
  NJ: { x: 975, y: 145, scale: 1 },
  DE: { x: 965, y: 160, scale: 1 },
  MD: { x: 955, y: 175, scale: 1 },
  VA: { x: 905, y: 185, scale: 1 },
  WV: { x: 880, y: 165, scale: 1 },
  NC: { x: 915, y: 255, scale: 1 },
  SC: { x: 945, y: 255, scale: 1 },
  GA: { x: 845, y: 255, scale: 1 },
  FL: { x: 915, y: 335, scale: 1 },
  AL: { x: 795, y: 320, scale: 1 },
  HI: { x: 50, y: 480, scale: 1 },
  AK: { x: 120, y: 480, scale: 1 },
};

// SVG paths for each state (simplified but recognizable boundaries)
const statePolygons: Record<string, string> = {
  WA: "M45,75 L125,75 L125,155 L45,155 Z",
  OR: "M45,155 L125,155 L125,225 L45,225 Z",
  CA: "M45,225 L125,225 L125,360 L45,360 Z",
  ID: "M125,75 L185,145 L185,180 L125,145 Z",
  NV: "M125,180 L185,240 L185,280 L125,240 Z",
  UT: "M185,140 L245,200 L245,240 L185,180 Z",
  WY: "M245,60 L325,120 L325,160 L245,100 Z",
  MT: "M245,30 L325,75 L325,100 L245,60 Z",
  CO: "M285,155 L365,215 L365,245 L285,185 Z",
  NM: "M285,245 L365,320 L365,350 L285,275 Z",
  AZ: "M185,280 L285,330 L285,360 L185,310 Z",
  ND: "M545,40 L635,80 L635,105 L545,65 Z",
  SD: "M545,105 L635,155 L635,180 L545,140 Z",
  NE: "M455,80 L545,140 L545,175 L455,115 Z",
  KS: "M455,175 L545,235 L545,270 L455,210 Z",
  OK: "M365,160 L455,210 L455,250 L365,200 Z",
  TX: "M365,250 L485,300 L485,360 L365,310 Z",
  MN: "M635,40 L715,100 L715,155 L635,95 Z",
  IA: "M635,155 L715,215 L715,250 L635,195 Z",
  MO: "M635,250 L715,310 L715,340 L635,280 Z",
  AR: "M545,270 L635,320 L635,360 L545,310 Z",
  LA: "M635,340 L715,400 L715,435 L635,375 Z",
  MS: "M715,215 L785,280 L785,320 L715,255 Z",
  TN: "M715,155 L820,215 L820,250 L715,190 Z",
  KY: { x: 845, y: 185, scale: 1 },
  KY: "M820,155 L890,215 L890,250 L820,190 Z",
  KY: "M820,155 L890,215 L890,250 L820,190 Z",
  IN: "M785,95 L855,140 L855,165 L785,120 Z",
  IL: "M730,135 L805,195 L805,225 L730,165 Z",
  MI: "M820,70 L890,130 L890,160 L820,100 Z",
  WI: "M770,65 L850,130 L850,155 L770,90 Z",
  OH: "M890,65 L945,130 L945,160 L890,95 Z",
  PA: "M945,65 L995,130 L995,155 L945,90 Z",
  NY: "M945,30 L995,75 L995,100 L945,55 Z",
  VT: "M995,30 L1025,100 L1025,130 L995,60 Z",
  NH: "M1025,30 L1055,100 L1055,130 L1025,60 Z",
  ME: "M1055,30 L1085,145 L1085,175 L1055,60 Z",
  MA: "M1055,100 L1085,165 L1085,190 L1055,135 Z",
  RI: "M1045,165 L1070,200 L1070,220 L1045,185 Z",
  CT: "M1020,165 L1045,210 L1045,230 L1020,190 Z",
  NJ: "M975,115 L1015,165 L1015,195 L975,145 Z",
  DE: "M960,155 L985,200 L985,220 L960,175 Z",
  MD: "M950,165 L980,215 L980,235 L950,190 Z",
  VA: "M890,155 L945,220 L945,255 L890,190 Z",
  WV: "M855,130 L915,200 L915,235 L855,165 Z",
  NC: "M890,255 L960,305 L960,335 L890,285 Z",
  SC: "M945,255 L985,305 L985,335 L945,285 Z",
  GA: "M820,255 L890,310 L890,340 L820,285 Z",
  FL: "M890,335 L960,380 L960,430 L890,375 Z",
  AL: "M785,300 L835,350 L835,375 L785,325 Z",
  HI: "M20,475 L65,510 L65,530 L20,495 Z",
  AK: "M85,475 L155,510 L155,530 L85,495 Z",
};

// Color scheme for states using brand colors
const getStateColor = (
  stateCode: string,
  isHovered: boolean,
  isSelected: boolean
): string => {
  if (isSelected) {
    return "#0EA5E9"; // Brand Azure - selected state
  }
  if (isHovered) {
    return "#1E3A8A"; // Democracy Blue - hovered state (darker)
  }
  return "#CBD5E1"; // Light slate for default
};

const getStateStrokeColor = (isHovered: boolean, isSelected: boolean): string => {
  if (isSelected) {
    return "#0EA5E9";
  }
  if (isHovered) {
    return "#1E3A8A";
  }
  return "#64748B"; // slate-500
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
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-brand-martinique to-brand-dark cursor-pointer group">
      {/* SVG Map Container */}
      <div className="relative w-full bg-brand-martinique rounded-lg overflow-hidden">
        <svg
          viewBox="0 0 1100 520"
          className="w-full h-auto block"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background */}
          <rect
            x="0"
            y="0"
            width="1100"
            height="520"
            fill="#0F1419"
            stroke="none"
          />

          {/* State polygons with interactive hover effects */}
          {allStateCodes.map((stateCode) => {
            const coords = stateCoordinates[stateCode];
            const polygon = statePolygons[stateCode];

            if (!coords || !polygon) return null;

            const isHovered = hoveredState === stateCode;
            const isSelected = selectedState?.code === stateCode;

            return (
              <motion.g
                key={stateCode}
                id={stateCode}
                onMouseEnter={() => onStateHover(stateCode)}
                onMouseLeave={() => onStateHover(null)}
                onClick={() => handleStateClick(stateCode)}
                className="cursor-pointer"
              >
                {/* Animated state path with bounce effect */}
                <motion.path
                  d={polygon}
                  fill={getStateColor(stateCode, isHovered, isSelected)}
                  stroke={getStateStrokeColor(isHovered, isSelected)}
                  strokeWidth={isHovered ? "2.5" : "1.5"}
                  animate={
                    isHovered
                      ? {
                          scale: 1.08,
                          filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.4))",
                        }
                      : {
                          scale: 1,
                          filter: "drop-shadow(0 0px 0px rgba(0, 0, 0, 0))",
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    mass: 1,
                  }}
                  transformOrigin={`${coords.x}px ${coords.y}px`}
                  style={{
                    transformBox: "fill-box",
                  }}
                />

                {/* State label */}
                <motion.text
                  x={coords.x}
                  y={coords.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="pointer-events-none select-none font-bold"
                  fontSize={isHovered ? "13" : "11"}
                  fontFamily="Arial, sans-serif"
                  fill={isHovered ? "#fff" : "#CBD5E1"}
                  fontWeight="700"
                  animate={
                    isHovered
                      ? { fontSize: 13, fill: "#FFFFFF" }
                      : { fontSize: 11, fill: "#CBD5E1" }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                >
                  {stateCode}
                </motion.text>

                {/* Glow effect on hover */}
                {isHovered && (
                  <motion.circle
                    cx={coords.x}
                    cy={coords.y}
                    r="35"
                    fill="none"
                    stroke="#0EA5E9"
                    strokeWidth="1"
                    opacity="0.2"
                    initial={{ r: 35, opacity: 0.4 }}
                    animate={{ r: 50, opacity: 0 }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                    }}
                  />
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Info Tooltip on Hover */}
      {hoveredState && (
        <motion.div
          className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm border border-brand-azure rounded-lg px-4 py-3 shadow-xl pointer-events-none"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <span className="text-brand-dark text-sm font-bold block">
            {stateData[hoveredState]?.name}
          </span>
          <p className="text-brand-dark text-xs mt-1 opacity-75">
            Response: {stateData[hoveredState]?.responseTime}
          </p>
          <p className="text-brand-azure text-xs mt-1 font-medium">
            Click to explore
          </p>
        </motion.div>
      )}

      {/* Selected State Badge */}
      {selectedState && (
        <motion.div
          className="absolute top-6 left-6 bg-brand-azure text-white rounded-lg px-4 py-2 shadow-lg pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
          }}
        >
          <span className="text-sm font-bold">✓ {selectedState.name}</span>
        </motion.div>
      )}

      {/* Instruction text when no state is hovered */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="text-center">
          <p className="text-white/40 text-sm font-medium">
            Hover over states to explore FOIA laws
          </p>
        </div>
      </div>
    </div>
  );
}
