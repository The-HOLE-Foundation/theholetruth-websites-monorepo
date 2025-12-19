/**
 * MappingHelper Component
 *
 * This component helps build the pathId → stateCode mapping by:
 * 1. Displaying all paths from the Figma export
 * 2. Allowing you to click each path and see its ID
 * 3. Generating the mapping code to copy/paste
 *
 * Usage:
 * 1. Import this component into TransparencyMap.tsx temporarily
 * 2. Click each state to identify it
 * 3. Copy the generated mapping code
 * 4. Paste into state-mappings.ts
 * 5. Remove this component once done
 */

import { useState } from "react";
import svgPaths from "./svg-paths";
import { pathToStateCode, ALL_STATE_CODES } from "./state-mappings";

export function MappingHelper() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [mappings, setMappings] = useState<Record<string, string>>({});
  const [currentStateCode, setCurrentStateCode] = useState<string>("");

  const unmappedPaths = Object.keys(svgPaths).filter(
    (pathId) => !pathToStateCode[pathId] && !mappings[pathId]
  );

  const handlePathClick = (pathId: string) => {
    setSelectedPath(pathId);
  };

  const handleAssignState = () => {
    if (selectedPath && currentStateCode) {
      setMappings((prev) => ({
        ...prev,
        [selectedPath]: currentStateCode,
      }));
      setSelectedPath(null);
      setCurrentStateCode("");
    }
  };

  const generateMappingCode = () => {
    const allMappings = { ...pathToStateCode, ...mappings };
    const lines = Object.entries(allMappings).map(
      ([pathId, stateCode]) => `  ${pathId}: "${stateCode}",  // TODO: Add state name`
    );
    return `export const pathToStateCode: Record<string, string> = {\n${lines.join("\n")}\n};`;
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Figma Map Path ID Mapper</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-blue-50 p-4 rounded">
            <h3 className="font-bold mb-2">Total Paths</h3>
            <p className="text-2xl">{Object.keys(svgPaths).length}</p>
          </div>
          <div className="bg-green-50 p-4 rounded">
            <h3 className="font-bold mb-2">Mapped</h3>
            <p className="text-2xl">
              {Object.keys(pathToStateCode).length + Object.keys(mappings).length}
            </p>
          </div>
          <div className="bg-yellow-50 p-4 rounded">
            <h3 className="font-bold mb-2">Unmapped</h3>
            <p className="text-2xl">{unmappedPaths.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Map Preview */}
          <div>
            <h2 className="text-xl font-bold mb-4">Click a State</h2>
            <div className="border rounded p-4 bg-gray-50">
              <svg
                className="w-full h-auto"
                viewBox="0 0 1446 1019"
                fill="none"
              >
                <rect width="1446" height="1019" fill="#172144" />
                {Object.entries(svgPaths).map(([pathId, pathData]) => {
                  const isMapped = pathToStateCode[pathId] || mappings[pathId];
                  const isSelected = pathId === selectedPath;

                  return (
                    <path
                      key={pathId}
                      d={pathData}
                      fill={
                        isSelected
                          ? "#22c55e"
                          : isMapped
                          ? "#10b981"
                          : "#F9F9F4"
                      }
                      stroke="#172144"
                      strokeWidth="1.5"
                      className="cursor-pointer hover:fill-blue-400 transition-colors"
                      onClick={() => handlePathClick(pathId)}
                    />
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Mapping Interface */}
          <div>
            <h2 className="text-xl font-bold mb-4">Assign State Code</h2>

            {selectedPath ? (
              <div className="bg-white border rounded p-4 mb-4">
                <p className="text-sm text-gray-600 mb-2">Selected Path ID:</p>
                <p className="font-mono text-lg mb-4 bg-gray-100 p-2 rounded">
                  {selectedPath}
                </p>

                <label className="block mb-2 font-medium">State Code:</label>
                <select
                  value={currentStateCode}
                  onChange={(e) => setCurrentStateCode(e.target.value)}
                  className="w-full border rounded px-3 py-2 mb-4"
                >
                  <option value="">-- Select State --</option>
                  {ALL_STATE_CODES.map((code) => (
                    <option
                      key={code}
                      value={code}
                      disabled={
                        Object.values(pathToStateCode).includes(code) ||
                        Object.values(mappings).includes(code)
                      }
                    >
                      {code}
                    </option>
                  ))}
                </select>

                <button
                  onClick={handleAssignState}
                  disabled={!currentStateCode}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-300"
                >
                  Assign {currentStateCode || "State"}
                </button>
              </div>
            ) : (
              <div className="bg-gray-100 border rounded p-4 text-center text-gray-600 mb-4">
                Click a state on the map to select it
              </div>
            )}

            {/* Current Session Mappings */}
            {Object.keys(mappings).length > 0 && (
              <div className="bg-white border rounded p-4 mb-4">
                <h3 className="font-bold mb-2">New Mappings This Session:</h3>
                <div className="space-y-1 text-sm font-mono max-h-40 overflow-y-auto">
                  {Object.entries(mappings).map(([pathId, stateCode]) => (
                    <div key={pathId} className="bg-green-50 p-1 rounded">
                      {pathId}: "{stateCode}"
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Generated Code */}
            <div className="bg-white border rounded p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold">Generated Mapping Code:</h3>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generateMappingCode());
                    alert("Copied to clipboard!");
                  }}
                  className="text-sm bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                >
                  Copy Code
                </button>
              </div>
              <pre className="bg-gray-50 p-3 rounded text-xs overflow-x-auto max-h-60 overflow-y-auto">
                {generateMappingCode()}
              </pre>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded p-4">
          <h3 className="font-bold mb-2">Instructions:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Click each state on the map (left side)</li>
            <li>Select the corresponding state code from the dropdown (right side)</li>
            <li>Click "Assign" to map the path ID to the state code</li>
            <li>Repeat for all 50 states</li>
            <li>Click "Copy Code" to copy the generated mapping</li>
            <li>
              Paste the code into <code className="bg-white px-1 rounded">apps/foundation-v2/client/components/figma-map/state-mappings.ts</code>
            </li>
            <li>Remove this MappingHelper component from TransparencyMap.tsx</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
