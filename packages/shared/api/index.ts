// Shared API utilities and constants for HOLE Foundation projects

export { type DemoResponse } from './types';

export const API_BASE_URL = process.env.VITE_API_URL || "/api";

export async function apiCall<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export async function postFOIARequest(data: any) {
  return apiCall("/foia-requests", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function postAnalytics(data: any) {
  return apiCall("/analytics", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function postCookieConsent(data: any) {
  return apiCall("/cookie-consent", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function postCourtCase(data: any) {
  return apiCall("/court-cases", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
