import { useEffect } from 'react';

interface SEOOptions {
  title: string;
  description?: string;
}

/** Sets a unique document title and meta description for each page. */
export function useSEO({ title, description }: SEOOptions) {
  useEffect(() => {
    document.title = `${title} | CRAVELY`;
    if (description) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', description);
    }
  }, [title, description]);
}
