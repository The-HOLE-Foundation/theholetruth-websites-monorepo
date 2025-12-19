/**
 * Contact Form API Endpoint
 *
 * POST /api/contact
 *
 * Handles contact form submissions with Turnstile protection
 */

import { validateTurnstileEnhanced, getClientIP } from '@hole/shared/utils/turnstile';

interface Env {
  TURNSTILE_SECRET_KEY: string;
  // Add your email service env vars here
  // RESEND_API_KEY?: string;
  // SENDGRID_API_KEY?: string;
}

interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
  'cf-turnstile-response': string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    // Parse form data
    const body = await request.json() as ContactFormData;
    const token = body['cf-turnstile-response'];

    // Validate required fields
    if (!body.name || !body.email || !body.message) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Missing required fields',
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Validate Turnstile token
    if (!token) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Missing Turnstile token',
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    const clientIP = getClientIP(request);
    const validation = await validateTurnstileEnhanced(
      token,
      env.TURNSTILE_SECRET_KEY,
      clientIP,
      {
        expectedAction: 'contact',
        expectedHostname: new URL(request.url).hostname,
        maxTokenAgeMinutes: 5,
      }
    );

    if (!validation.valid) {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Bot verification failed',
          reason: validation.reason,
        }),
        {
          status: 403,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // TODO: Process the contact form submission
    // For now, we'll just log it
    console.log('Contact form submission:', {
      name: body.name,
      email: body.email,
      subject: body.subject,
      message: body.message,
      verifiedAt: validation.data?.challenge_ts,
    });

    // TODO: Send email using your preferred service
    // Example with Resend:
    // if (env.RESEND_API_KEY) {
    //   const resendResponse = await fetch('https://api.resend.com/emails', {
    //     method: 'POST',
    //     headers: {
    //       'Authorization': `Bearer ${env.RESEND_API_KEY}`,
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //       from: 'contact@theholetruth.org',
    //       to: 'admin@theholetruth.org',
    //       subject: body.subject || 'New Contact Form Submission',
    //       text: `From: ${body.name} (${body.email})\n\n${body.message}`,
    //     }),
    //   });
    // }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Your message has been received. We\'ll get back to you soon!',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Failed to process your message. Please try again.',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

// Handle OPTIONS for CORS
export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Max-Age': '86400',
    },
  });
};
