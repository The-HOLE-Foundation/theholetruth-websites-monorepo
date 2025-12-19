/**
 * Cloudflare Turnstile Server-Side Validation Utilities
 *
 * This module provides utilities for validating Cloudflare Turnstile tokens
 * on the server-side, ensuring bot protection for forms and API endpoints.
 */

export interface TurnstileValidationResponse {
  success: boolean;
  challenge_ts?: string;
  hostname?: string;
  'error-codes'?: string[];
  action?: string;
  cdata?: string;
}

export interface TurnstileValidationOptions {
  expectedAction?: string;
  expectedHostname?: string;
  maxTokenAgeMinutes?: number;
}

export interface ValidationResult {
  valid: boolean;
  reason?: string;
  data?: TurnstileValidationResponse;
  tokenAge?: number;
  errors?: string[];
}

/**
 * Validates a Turnstile token against Cloudflare's siteverify API
 *
 * @param token - The Turnstile token from the client
 * @param secret - Your Turnstile secret key
 * @param remoteip - The client's IP address (optional but recommended)
 * @returns Promise<TurnstileValidationResponse>
 */
export async function validateTurnstileToken(
  token: string,
  secret: string,
  remoteip?: string
): Promise<TurnstileValidationResponse> {
  const formData = new FormData();
  formData.append('secret', secret);
  formData.append('response', token);

  if (remoteip) {
    formData.append('remoteip', remoteip);
  }

  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: formData,
      }
    );

    const result: TurnstileValidationResponse = await response.json();
    return result;
  } catch (error) {
    console.error('Turnstile validation error:', error);
    return {
      success: false,
      'error-codes': ['internal-error']
    };
  }
}

/**
 * Enhanced validation with additional checks for action, hostname, and token age
 *
 * @param token - The Turnstile token from the client
 * @param secret - Your Turnstile secret key
 * @param remoteip - The client's IP address
 * @param options - Additional validation options
 * @returns Promise<ValidationResult>
 */
export async function validateTurnstileEnhanced(
  token: string,
  secret: string,
  remoteip?: string,
  options: TurnstileValidationOptions = {}
): Promise<ValidationResult> {
  // Input validation
  if (!token || typeof token !== 'string') {
    return {
      valid: false,
      reason: 'invalid_token_format',
    };
  }

  if (token.length > 2048) {
    return {
      valid: false,
      reason: 'token_too_long',
    };
  }

  // Perform basic validation
  const validation = await validateTurnstileToken(token, secret, remoteip);

  if (!validation.success) {
    return {
      valid: false,
      reason: 'turnstile_failed',
      errors: validation['error-codes'],
    };
  }

  // Check action if specified
  if (options.expectedAction && validation.action !== options.expectedAction) {
    return {
      valid: false,
      reason: 'action_mismatch',
      data: validation,
    };
  }

  // Check hostname if specified
  if (options.expectedHostname && validation.hostname !== options.expectedHostname) {
    return {
      valid: false,
      reason: 'hostname_mismatch',
      data: validation,
    };
  }

  // Check token age
  let tokenAge = 0;
  if (validation.challenge_ts) {
    const challengeTime = new Date(validation.challenge_ts);
    const now = new Date();
    tokenAge = (now.getTime() - challengeTime.getTime()) / (1000 * 60); // minutes

    const maxAge = options.maxTokenAgeMinutes || 5;
    if (tokenAge > maxAge) {
      console.warn(`Turnstile token is ${tokenAge.toFixed(1)} minutes old (max: ${maxAge})`);
      return {
        valid: false,
        reason: 'token_expired',
        tokenAge,
        data: validation,
      };
    }
  }

  return {
    valid: true,
    data: validation,
    tokenAge,
  };
}

/**
 * Extract Turnstile token from FormData or JSON request
 *
 * @param request - The incoming request
 * @returns Promise<string | null>
 */
export async function extractTurnstileToken(request: Request): Promise<string | null> {
  const contentType = request.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const body = await request.json();
    return body['cf-turnstile-response'] || body.token || null;
  }

  if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    return formData.get('cf-turnstile-response') as string || null;
  }

  return null;
}

/**
 * Get client IP address from request headers
 *
 * @param request - The incoming request
 * @returns string
 */
export function getClientIP(request: Request): string {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0].trim() ||
    request.headers.get('X-Real-IP') ||
    'unknown'
  );
}
