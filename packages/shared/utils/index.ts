// Shared utility functions

// Export Turnstile utilities
export * from './turnstile';

export function hashIP(ip: string): string {
  // Simple hash function for IP anonymization
  // Note: In production, use a proper cryptographic hash
  let hash = 0;
  for (let i = 0; i < ip.length; i++) {
    const char = ip.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16);
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function getCookieConsent(): Record<string, boolean> {
  if (typeof localStorage === "undefined") return {};
  const stored = localStorage.getItem("cookieConsent");
  return stored ? JSON.parse(stored) : {};
}

export function setCookieConsent(consent: Record<string, boolean>): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem("cookieConsent", JSON.stringify(consent));
}

export function shouldTrackAnalytics(): boolean {
  const consent = getCookieConsent();
  return consent.functional === true && consent.analytics === true;
}

export function shouldAllowResearch(): boolean {
  const consent = getCookieConsent();
  return consent.functional === true && consent.research === true;
}

export function getStateLabel(code: string): string {
  const states: Record<string, string> = {
    AL: "Alabama",
    AK: "Alaska",
    AZ: "Arizona",
    AR: "Arkansas",
    CA: "California",
    CO: "Colorado",
    CT: "Connecticut",
    DE: "Delaware",
    FL: "Florida",
    GA: "Georgia",
    HI: "Hawaii",
    ID: "Idaho",
    IL: "Illinois",
    IN: "Indiana",
    IA: "Iowa",
    KS: "Kansas",
    KY: "Kentucky",
    LA: "Louisiana",
    ME: "Maine",
    MD: "Maryland",
    MA: "Massachusetts",
    MI: "Michigan",
    MN: "Minnesota",
    MS: "Mississippi",
    MO: "Missouri",
    MT: "Montana",
    NE: "Nebraska",
    NV: "Nevada",
    NH: "New Hampshire",
    NJ: "New Jersey",
    NM: "New Mexico",
    NY: "New York",
    NC: "North Carolina",
    ND: "North Dakota",
    OH: "Ohio",
    OK: "Oklahoma",
    OR: "Oregon",
    PA: "Pennsylvania",
    RI: "Rhode Island",
    SC: "South Carolina",
    SD: "South Dakota",
    TN: "Tennessee",
    TX: "Texas",
    UT: "Utah",
    VT: "Vermont",
    VA: "Virginia",
    WA: "Washington",
    WV: "West Virginia",
    WI: "Wisconsin",
    WY: "Wyoming",
    DC: "District of Columbia",
  };
  return states[code] || code;
}
