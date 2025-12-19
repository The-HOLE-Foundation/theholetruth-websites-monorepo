/**
 * HOLE Foundation Authentication Module
 *
 * Provides Auth0 integration for theholetruth.org and theholefoundation.org
 *
 * @module @hole/shared/auth
 */

export { HoleAuth0Provider, HoleAuth0ProviderWithRouter } from './HoleAuth0Provider';
export { ProtectedRoute, AuthLoading, AuthError } from './ProtectedRoute';
export { AuthCallback } from './Callback';
export { useAuth } from './useAuth';
export type { UseAuthReturn } from './useAuth';
export { getAuth0Config, AUTH0_SCOPES } from './config';
export type { Auth0Config } from './config';

// Re-export Auth0 types for convenience
export type { User } from '@auth0/auth0-react';
