import { useEffect } from 'react';
import { INSTITUTE_CONFIG } from '../data/institute';

interface DocumentMetaOptions {
  title: string;
  description: string;
}

export function useDocumentMeta({ title, description }: DocumentMetaOptions): void {
  useEffect(() => {
    const fullTitle = title.includes(INSTITUTE_CONFIG.acronym)
      ? title
      : `${title} | ${INSTITUTE_CONFIG.instituteName}`;

    document.title = fullTitle;

    const setMetaTag = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attribute, value);
      }
    };

    setMetaTag('meta[name="description"]', 'content', description);
    setMetaTag('meta[property="og:title"]', 'content', fullTitle);
    setMetaTag('meta[property="og:description"]', 'content', description);
    setMetaTag('meta[name="twitter:title"]', 'content', fullTitle);
    setMetaTag('meta[name="twitter:description"]', 'content', description);

    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description]);
}
