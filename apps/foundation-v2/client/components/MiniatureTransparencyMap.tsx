import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MiniatureTransparencyMap() {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const navigate = useNavigate();

  const allStates = [
    "AL",
    "AK",
    "AZ",
    "AR",
    "CA",
    "CO",
    "CT",
    "DE",
    "FL",
    "GA",
    "HI",
    "ID",
    "IL",
    "IN",
    "IA",
    "KS",
    "KY",
    "LA",
    "ME",
    "MD",
    "MA",
    "MI",
    "MN",
    "MS",
    "MO",
    "MT",
    "NE",
    "NV",
    "NH",
    "NJ",
    "NM",
    "NY",
    "NC",
    "ND",
    "OH",
    "OK",
    "OR",
    "PA",
    "RI",
    "SC",
    "SD",
    "TN",
    "TX",
    "UT",
    "VT",
    "VA",
    "WA",
    "WV",
    "WI",
    "WY",
  ];

  const handleClick = () => {
    navigate("/transparency-map");
  };

  return (
    <a
      onClick={handleClick}
      className="block rounded-lg overflow-hidden hover:opacity-90 transition-opacity cursor-pointer group relative"
    >
      <div className="relative bg-white rounded-lg p-6">
        <div className="relative overflow-hidden rounded-lg mb-4 bg-gray-50">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/c7ea149f1992ed1a193d0a589b9ce6d48b81a10a?width=1008"
            alt="United States FOIA Jurisdictions Map Preview"
            className="w-full h-auto block group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="bg-brand-azure text-white px-4 py-2 rounded-lg font-muller font-bold text-center">
                Explore Interactive Map
              </div>
            </div>
          </div>
        </div>

        <p className="font-muller text-sm text-brand-dark text-center">
          Click to view all 50 states + federal FOIA jurisdictions
        </p>

        <div className="grid grid-cols-5 gap-1 mt-4">
          {allStates.slice(0, 10).map((code) => (
            <div
              key={code}
              className="px-1 py-1 bg-gray-200 rounded text-xs font-bold text-brand-dark text-center"
            >
              {code}
            </div>
          ))}
          <div className="col-span-5 text-center text-xs text-brand-dark font-muller mt-2">
            + 40 more states
          </div>
        </div>
      </div>
    </a>
  );
}
