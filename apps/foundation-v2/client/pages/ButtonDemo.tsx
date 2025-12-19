import React from 'react';
import { Button } from '@hole/tailgrids-components';

/**
 * ButtonDemo - Showcase page for button components
 *
 * Displays all button states from the Figma design:
 * - Button (Democracy Blue)
 * - Button (AI Orange)
 * - Default, Hover, Pressed, Disabled states
 */
const ButtonDemo: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            TailGrids Button Components
          </h1>
          <p className="text-lg text-gray-600">
            Democracy Blue and AI Orange themed buttons from TailGrids 2.0 design system
          </p>
        </div>

        {/* Blue Button States */}
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">
            Blue Button (Democracy Blue)
          </h2>

          {/* Default State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Default State</h3>
                <p className="text-sm text-gray-500">
                  Dark blue background with light border
                </p>
              </div>
              <Button onClick={() => alert('Button clicked!')}>
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Hover State (Simulated) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Hover State</h3>
                <p className="text-sm text-gray-500">
                  Light background with dark border (hover over default button to see)
                </p>
              </div>
              <Button variant="hover">
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Pressed State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Pressed State</h3>
                <p className="text-sm text-gray-500">
                  Light background with inset shadow (click default button to see)
                </p>
              </div>
              <Button variant="pressed">
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Disabled State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Disabled State</h3>
                <p className="text-sm text-gray-500">
                  Gray background, cannot be clicked
                </p>
              </div>
              <Button disabled>
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Interactive Examples */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Interactive Examples</h3>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => alert('Submit clicked!')}>
                Submit
              </Button>
              <Button onClick={() => alert('Cancel clicked!')}>
                Cancel
              </Button>
              <Button onClick={() => alert('Continue clicked!')}>
                Continue
              </Button>
              <Button disabled>
                Processing...
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Usage Example */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Usage</h3>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{`import { Button } from '@hole/tailgrids-components';

// Basic usage
<Button onClick={handleClick}>
  Click me
</Button>

// Disabled state
<Button disabled>
  Disabled
</Button>

// With custom className
<Button className="w-full">
  Full width button
</Button>`}</code>
            </pre>
          </div>
        </div>

        {/* Orange Button States */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8 space-y-8">
          <h2 className="text-2xl font-bold text-gray-900 border-b pb-4">
            Orange Button (AI Orange)
          </h2>

          {/* Default State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Default State</h3>
                <p className="text-sm text-gray-500">
                  Bright orange background with light border
                </p>
              </div>
              <Button onClick={() => alert('Sign Up clicked!')}>
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Hover State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Hover State</h3>
                <p className="text-sm text-gray-500">
                  Dark border appears (hover over default button to see)
                </p>
              </div>
              <Button variant="hover">
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Pressed State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Pressed State</h3>
                <p className="text-sm text-gray-500">
                  Dark border with inset shadow (click to see)
                </p>
              </div>
              <Button variant="pressed">
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Disabled State */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Disabled State</h3>
                <p className="text-sm text-gray-500">
                  Gray background, cannot be clicked
                </p>
              </div>
              <Button disabled>
                Button
              </Button>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Interactive Examples */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Interactive Examples (In Navigation)</h3>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-600 mb-4">
                The Button is now used in the navigation for:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li>✓ <strong>Sign Up</strong> button (desktop & mobile)</li>
                <li>✓ <strong>Logout</strong> button (desktop & mobile)</li>
              </ul>
              <p className="text-gray-600 mt-4 text-sm">
                Check the navigation bar at the top of the page to see the buttons in action!
              </p>
            </div>
          </div>
        </div>

        {/* Design Specs */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Design Specifications</h3>
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Blue Button</h4>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-medium text-gray-700">Primary Color</dt>
                  <dd className="text-gray-600">#1E3A8A (Democracy Blue)</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Font</dt>
                  <dd className="text-gray-600">AgencyFB Bold</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Font Size</dt>
                  <dd className="text-gray-600">20px / 1.25rem</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Padding</dt>
                  <dd className="text-gray-600">12px 24px</dd>
                </div>
              </dl>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Orange Button</h4>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-medium text-gray-700">Primary Color</dt>
                  <dd className="text-gray-600">#F95316 (AI Orange)</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Font</dt>
                  <dd className="text-gray-600">AgencyFB Bold</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Font Size</dt>
                  <dd className="text-gray-600">20px / 1.25rem</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Padding</dt>
                  <dd className="text-gray-600">12px 24px</dd>
                </div>
              </dl>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Shared Specs</h4>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-medium text-gray-700">Border Radius</dt>
                  <dd className="text-gray-600">8px</dd>
                </div>
                <div>
                  <dt className="font-medium text-gray-700">Border Width</dt>
                  <dd className="text-gray-600">1px</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonDemo;
