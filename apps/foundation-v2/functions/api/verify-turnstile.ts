/**
 * Turnstile Verification API Endpoint
 *
 * POST /api/verify-turnstile
 *
 * Validates Turnstile tokens from client-side forms
 */

import { validateTurnstileEnhanced, getClientIP } from '@hole/shared/utils/turnstile';

interface Env {
  TURNSTILE_SECRET_KEY: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    // Parse request body
    const body = await request.json();
    const token = body.token || body['cf-turnstile-response'];

    if (!token) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'No Turnstile token provided',
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Get client IP
    const clientIP = getClientIP(request);

    // Validate token
    const result = await validateTurnstileEnhanced(
      token,
      env.TURNSTILE_SECRET_KEY,
      clientIP,
      {
        expectedHostname: new URL(request.url).hostname,
        maxTokenAgeMinutes: 5,
      }
    );

    if (!result.valid) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Turnstile validation failed',
          reason: result.reason,
          errors: result.errors,
        }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        hostname: result.data?.hostname,
        challenge_ts: result.data?.challenge_ts,
        tokenAge: result.tokenAge,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Internal server error',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
