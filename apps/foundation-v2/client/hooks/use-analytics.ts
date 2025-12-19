/**
 * Analytics Hook - Zaraz Custom Event Tracking
 *
 * Tracks user interactions across TheHoleTruth.org:
 * - Page views
 * - Transparency map clicks
 * - Wiki page visits
 * - FOIA generator usage
 * - State selections
 * - Time on page
 */

import { useEffect, useRef } from 'react';

// TypeScript declarations for Zaraz
declare global {
  interface Window {
    zaraz?: {
      track: (eventName: string, eventData?: Record<string, any>) => void;
      set: (key: string, value: any) => void;
      ecommerce: (eventName: string, eventData?: Record<string, any>) => void;
    };
    dataLayer?: any[];
  }
}

export const useAnalytics = () => {
  /**
   * Track custom event
   */
  const track = (eventName: string, eventData?: Record<string, any>) => {
    if (typeof window === 'undefined') return;

    // Primary: Zaraz tracking
    if (window.zaraz) {
      window.zaraz.track(eventName, eventData);
      console.log('📊 Zaraz event:', eventName, eventData);
    }

    // Fallback: dataLayer for GTM compatibility
    if (window.dataLayer) {
      window.dataLayer.push({
        event: eventName,
        ...eventData,
      });
    }
  };

  /**
   * Set user property
   */
  const setUserProperty = (key: string, value: any) => {
    if (typeof window === 'undefined') return;

    if (window.zaraz) {
      window.zaraz.set(key, value);
    }
  };

  /**
   * Track page view (call on route change)
   */
  const trackPageView = (pagePath: string, pageTitle: string) => {
    track('pageview', {
      page_path: pagePath,
      page_title: pageTitle,
      page_location: window.location.href,
    });
  };

  return {
    track,
    setUserProperty,
    trackPageView,
  };
};

/**
 * Hook: Track time spent on page
 * Automatically tracks when user leaves page
 */
export const usePageTimer = (pageName: string) => {
  const { track } = useAnalytics();
  const startTime = useRef<number>(Date.now());

  useEffect(() => {
    startTime.current = Date.now();

    return () => {
      const timeSpent = Math.round((Date.now() - startTime.current) / 1000); // seconds

      track('time_on_page', {
        page_name: pageName,
        time_spent_seconds: timeSpent,
      });
    };
  }, [pageName]);
};

/**
 * Hook: Track scroll depth
 */
export const useScrollTracking = (pageName: string) => {
  const { track } = useAnalytics();
  const maxScroll = useRef(0);
  const tracked25 = useRef(false);
  const tracked50 = useRef(false);
  const tracked75 = useRef(false);
  const tracked100 = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );

      maxScroll.current = Math.max(maxScroll.current, scrollPercent);

      // Track milestones
      if (scrollPercent >= 25 && !tracked25.current) {
        tracked25.current = true;
        track('scroll_depth', { page: pageName, depth: 25 });
      }
      if (scrollPercent >= 50 && !tracked50.current) {
        tracked50.current = true;
        track('scroll_depth', { page: pageName, depth: 50 });
      }
      if (scrollPercent >= 75 && !tracked75.current) {
        tracked75.current = true;
        track('scroll_depth', { page: pageName, depth: 75 });
      }
      if (scrollPercent >= 90 && !tracked100.current) {
        tracked100.current = true;
        track('scroll_depth', { page: pageName, depth: 100 });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pageName]);
};

/**
 * Hook: Track clicks on specific elements
 */
export const useClickTracking = () => {
  const { track } = useAnalytics();

  const trackClick = (elementName: string, metadata?: Record<string, any>) => {
    track('element_click', {
      element: elementName,
      ...metadata,
    });
  };

  return { trackClick };
};
