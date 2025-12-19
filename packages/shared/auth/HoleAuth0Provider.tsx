/**
 * HOLE Foundation Auth0 Provider - SIMPLIFIED
 *
 * Basic Auth0 integration without organization complexity
 * Phase 1: Database authentication (username/password)
 * Phase 2: Add OAuth/SSO later
 */

import { Auth0Provider, AppState } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';
import { ReactNode } from 'react';
import { getAuth0Config, AUTH0_SCOPES } from './config';

interface HoleAuth0ProviderProps {
  children: ReactNode;
}

export function HoleAuth0Provider({ children }: HoleAuth0ProviderProps) {
  const navigate = useNavigate();
  const config = getAuth0Config();

  /**
   * Handle redirect callback after login
   * Returns user to the page they were trying to access
   */
  const onRedirectCallback = (appState?: AppState) => {
    navigate(appState?.returnTo || window.location.pathname);
  };

  return (
    <Auth0Provider
      domain={config.domain}
      clientId={config.clientId}
      authorizationParams={{
        redirect_uri: config.redirectUri,
        audience: config.audience,
        scope: AUTH0_SCOPES.full
        // No organization parameter - keeping it simple for now
      }}
      onRedirectCallback={onRedirectCallback}
      useRefreshTokens={true}
      cacheLocation="localstorage"
    >
      {children}
    </Auth0Provider>
  );
}

/**
 * Auth0Provider wrapper that works with React Router
 * Must be nested inside BrowserRouter
 */
export function HoleAuth0ProviderWithRouter({ children }: HoleAuth0ProviderProps) {
  return (
    <HoleAuth0Provider>
      {children}
    </HoleAuth0Provider>
  );
}
