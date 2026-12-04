import {useEffect} from 'react';
import {ROUTE_SEO} from '../data/seoContent';

interface SeoOverride {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo(path: string, override?: SeoOverride) {
  useEffect(() => {
    const config = ROUTE_SEO[path] || ROUTE_SEO['/'];
    const title = override?.title || config.title;
    const description = override?.description || config.description;
    const keywords = override?.keywords || config.keywords;
    const canonicalUrl = `${window.location.origin}${override?.canonicalPath || path}`;

    document.title = title;

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);

    // Open Graph
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description,
    );
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag(
      'meta[property="og:image"]',
      'property',
      'og:image',
      `${window.location.origin}/src/assets/images/hero_telechat_studio_1796412599534.jpg`,
    );

    // Twitter Cards
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description,
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      `${window.location.origin}/src/assets/images/hero_telechat_studio_1796412599534.jpg`,
    );

    // Canonical URL
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Optional route-specific JSON-LD
    const existingDynamicLd = document.getElementById('telechat-route-jsonld');
    if (existingDynamicLd) {
      existingDynamicLd.remove();
    }
    if (override?.jsonLd) {
      const script = document.createElement('script');
      script.id = 'telechat-route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(override.jsonLd);
      document.head.appendChild(script);
    }
  }, [
    path,
    override?.title,
    override?.description,
    override?.keywords,
    override?.canonicalPath,
    override?.jsonLd,
  ]);
}
