/**
 * Transparency Map Iframe Component
 *
 * Embeds the Interactive Transparency Map as an iframe.
 * The map shows transparency statutes for each US jurisdiction at a glance.
 *
 * Usage:
 * ```tsx
 * import { TransparencyMapIframe } from '@hole/tailgrids-components';
 *
 * <TransparencyMapIframe
 *   height="600px"
 *   className="w-full rounded-lg shadow-lg"
 * />
 * ```
 */

import React from 'react';

export interface TransparencyMapIframeProps {
  /**
   * Height of the iframe (default: 600px)
   */
  height?: string;

  /**
   * Width of the iframe (default: 100%)
   */
  width?: string;

  /**
   * Additional CSS classes to apply to the iframe container
   */
  className?: string;

  /**
   * URL of the transparency map (default: hosted version)
   * Can be overridden for local development or different deployments
   */
  mapUrl?: string;

  /**
   * Loading state text (default: "Loading transparency map...")
   */
  loadingText?: string;
}

export const TransparencyMapIframe: React.FC<TransparencyMapIframeProps> = ({
  height = '600px',
  width = '100%',
  className = '',
  mapUrl = 'https://transparency-map.theholetruth.org', // Update with actual URL
  loadingText = 'Loading transparency map...'
}) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  const handleLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className={`relative ${className}`} style={{ width, height }}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-950 bg-opacity-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-democracy-500 mx-auto mb-4"></div>
            <p className="text-white">{loadingText}</p>
          </div>
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-950 bg-opacity-90">
          <div className="text-center p-8">
            <p className="text-ai-500 text-lg mb-4">Failed to load transparency map</p>
            <p className="text-gray-400 text-sm">Please check your connection and try again</p>
          </div>
        </div>
      )}

      <iframe
        src={mapUrl}
        title="US Transparency Laws Interactive Map"
        width="100%"
        height="100%"
        onLoad={handleLoad}
        onError={handleError}
        className="border-0 rounded-lg"
        style={{
          display: hasError ? 'none' : 'block',
          width: '100%',
          height: '100%'
        }}
        allow="fullscreen"
        loading="lazy"
      />
    </div>
  );
};

export default TransparencyMapIframe;
