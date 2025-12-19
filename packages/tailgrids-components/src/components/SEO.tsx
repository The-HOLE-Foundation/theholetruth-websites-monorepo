import { useEffect } from 'react';

/**
 * SEO Component - Manages meta tags, Open Graph, Twitter Cards, and Schema.org
 *
 * @example
 * ```tsx
 * <SEO
 *   title="Texas FOIA Laws | Transparency Wiki"
 *   description="Complete guide to Texas Public Information Act"
 *   canonical="https://theholetruth.org/wiki/texas"
 *   ogImage="https://theholetruth.org/og-image-texas.jpg"
 *   schema={{
 *     "@context": "https://schema.org",
 *     "@type": "WebPage",
 *     "name": "Texas FOIA Laws"
 *   }}
 * />
 * ```
 */

export interface SEOProps {
  /** Page title (will be used for <title>, og:title, twitter:title) */
  title: string;

  /** Page description (meta description, og:description, twitter:description) */
  description: string;

  /** Canonical URL of the page */
  canonical: string;

  /** Keywords for the page (comma-separated) */
  keywords?: string;

  /** Open Graph image URL (will also be used for twitter:image) */
  ogImage?: string;

  /** Twitter card type (default: summary_large_image) */
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';

  /** Schema.org structured data (JSON-LD format) */
  schema?: Record<string, any>;

  /** Site name (for og:site_name) */
  siteName?: string;

  /** Page type (for og:type) - default: website */
  type?: 'website' | 'article' | 'profile';

  /** Author name (for articles) */
  author?: string;

  /** Publication date (for articles) */
  publishedTime?: string;

  /** Last modified date (for articles) */
  modifiedTime?: string;

  /** Robots directives (default: index,follow) */
  robots?: string;

  /** Language code (default: en) */
  lang?: string;
}

export function SEO({
  title,
  description,
  canonical,
  keywords,
  ogImage = 'https://theholetruth.org/og-default.jpg',
  twitterCard = 'summary_large_image',
  schema,
  siteName = 'The HOLE Foundation',
  type = 'website',
  author,
  publishedTime,
  modifiedTime,
  robots = 'index,follow',
  lang = 'en',
}: SEOProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Set or update meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;

      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute('content', content);
    };

    // Set or update link tags
    const updateLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;

      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }

      element.setAttribute('href', href);
    };

    // Basic meta tags
    updateMetaTag('description', description);
    if (keywords) {
      updateMetaTag('keywords', keywords);
    }
    updateMetaTag('robots', robots);

    // Set HTML lang attribute
    document.documentElement.lang = lang;

    // Open Graph tags
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:url', canonical, true);
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:site_name', siteName, true);

    // Article-specific Open Graph tags
    if (type === 'article') {
      if (author) updateMetaTag('article:author', author, true);
      if (publishedTime) updateMetaTag('article:published_time', publishedTime, true);
      if (modifiedTime) updateMetaTag('article:modified_time', modifiedTime, true);
    }

    // Twitter Card tags
    updateMetaTag('twitter:card', twitterCard);
    updateMetaTag('twitter:url', canonical);
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);

    // Canonical link
    updateLinkTag('canonical', canonical);

    // Schema.org structured data
    if (schema) {
      let scriptElement = document.querySelector('script[type="application/ld+json"]');

      if (!scriptElement) {
        scriptElement = document.createElement('script');
        scriptElement.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptElement);
      }

      scriptElement.textContent = JSON.stringify(schema);
    }
  }, [
    title,
    description,
    canonical,
    keywords,
    ogImage,
    twitterCard,
    schema,
    siteName,
    type,
    author,
    publishedTime,
    modifiedTime,
    robots,
    lang,
  ]);

  // This component doesn't render anything
  return null;
}

/**
 * Pre-built schema generators for common page types
 */

export const SchemaGenerators = {
  /**
   * Generate Schema.org markup for a wiki page about state FOIA laws
   */
  wikiPage: (state: string, statuteName: string, citation: string, url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${state} FOIA Laws`,
    description: `Complete guide to ${statuteName} (${citation})`,
    url,
    mainEntity: {
      '@type': 'GovernmentService',
      name: statuteName,
      serviceType: 'Public Records Request',
      areaServed: {
        '@type': 'State',
        name: state,
      },
      provider: {
        '@type': 'GovernmentOrganization',
        name: `State of ${state}`,
      },
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://theholetruth.org',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Wiki',
          item: 'https://theholetruth.org/wiki',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: state,
          item: url,
        },
      ],
    },
  }),

  /**
   * Generate Schema.org markup for the Foundation organization
   */
  organization: () => ({
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: 'The HOLE Foundation',
    alternateName: 'Honest Oversight & Legal Ethics Foundation',
    url: 'https://theholefoundation.org',
    logo: 'https://theholefoundation.org/logo.png',
    description: 'Nonprofit deploying AI for government transparency and accountability',
    foundingDate: '2024',
    founder: {
      '@type': 'Person',
      name: 'Dr. Joseph T. Herrmann',
    },
    sameAs: [
      'https://theholetruth.org',
      'https://github.com/The-HOLE-Foundation',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      email: 'contact@theholefoundation.org',
    },
  }),

  /**
   * Generate Schema.org markup for the FOIA Generator tool
   */
  webApplication: () => ({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FOIA Request Generator',
    description: 'AI-powered tool to generate Freedom of Information Act requests for any US jurisdiction',
    url: 'https://theholetruth.org/foia-generator',
    applicationCategory: 'GovernmentApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Generate FOIA requests for all 50 states + Federal',
      'AI-powered request drafting',
      'State-specific exemptions guidance',
      'Citation lookup',
    ],
  }),

  /**
   * Generate Schema.org markup for mission/about pages
   */
  aboutPage: (title: string, description: string, url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: title,
    description,
    url,
    mainEntity: {
      '@type': 'NGO',
      name: 'The HOLE Foundation',
      url: 'https://theholefoundation.org',
    },
  }),
};

export default SEO;
