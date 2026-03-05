import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogUrl?: string;
}

export function SEO({ title, description, keywords, ogImage, ogUrl }: SEOProps) {
  useEffect(() => {
    // Update title - only append "Smile Dental Clinic" if not already in the title
    const fullTitle = title.includes('Smile Dental Clinic') 
      ? title 
      : `${title} | Smile Dental Clinic, Pune`;
    document.title = fullTitle;

    // Update meta tags
    updateMetaTag('name', 'description', description);
    
    if (keywords) {
      updateMetaTag('name', 'keywords', keywords);
    }

    // Open Graph tags
    updateMetaTag('property', 'og:title', title);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:type', 'website');
    
    if (ogImage) {
      updateMetaTag('property', 'og:image', ogImage);
    }
    
    if (ogUrl) {
      updateMetaTag('property', 'og:url', ogUrl);
    }

    // Twitter Card tags
    updateMetaTag('name', 'twitter:card', 'summary_large_image');
    updateMetaTag('name', 'twitter:title', title);
    updateMetaTag('name', 'twitter:description', description);
    
    if (ogImage) {
      updateMetaTag('name', 'twitter:image', ogImage);
    }
  }, [title, description, keywords, ogImage, ogUrl]);

  return null;
}

function updateMetaTag(attribute: string, key: string, content: string) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  
  element.setAttribute('content', content);
}
