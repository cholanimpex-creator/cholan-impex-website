import { useEffect } from 'react';
import { products } from '@/data/products';
import { companyInfo } from '@/data/site';

type MetaSpec = {
  title: string;
  description: string;
};

const ROUTE_META: Record<string, MetaSpec> = {
  '/': {
    title: 'Cholan Impex | Indian Coffee, Cardamom & Spices Exporter | Chennai, India',
    description:
      'Indian coffee, cardamom and spices for international markets. Built on quality, integrity and lasting trade relationships. Indian Coffee Exporter & Spices Supplier.',
  },
  '/about': {
    title: 'About Us | Cholan Impex, Chola Trade Legacy & Global Export Vision',
    description:
      'Learn about Cholan Impex Private Limited in Chennai, India, inspired by the Chola maritime legacy and committed to transparent B2B agricultural exports.',
  },
  '/products': {
    title: 'Our Products | Indian Coffee, Green Cardamom & Spices | Cholan Impex',
    description:
      'Explore export grade Indian Arabica Coffee, Robusta Coffee, Green Cardamom, and South Indian Spices with full specifications, grades, and MOQ.',
  },
  '/quality': {
    title: 'Quality & Certifications | IEC, GST & Coffee Board RCMC | Cholan Impex',
    description:
      'Quality assurance, Pre shipment inspection, export packaging, and statutory export registrations (IEC, GST, Coffee Board RCMC) at Cholan Impex.',
  },
  '/sourcing': {
    title: 'Sourcing & Export Process | Cholan Impex, From Indian Origins to Global Ports',
    description:
      'Our 6-stage B2B export process: product sourcing, quality inspection, export packaging, documentation, shipping coordination, and international delivery.',
  },
  '/quote': {
    title: 'Request a Quote (RFQ) | Cholan Impex, B2B Export Quotation',
    description:
      'Submit a Request for Quotation (RFQ) for Indian Arabica coffee, Robusta coffee, green cardamom, or South Indian spices. Direct B2B export support.',
  },
  '/contact': {
    title: 'Contact Us | Cholan Impex, Chennai, India Export Office',
    description:
      'Contact Cholan Impex Private Limited in Chennai, India via email (exports@cholanimpex.com), WhatsApp, Telegram, LinkedIn, or our B2B enquiry form.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Cholan Impex Private Limited',
    description: 'Privacy Policy and B2B buyer data protection practices of Cholan Impex Private Limited.',
  },
  '/terms': {
    title: 'Terms & Conditions | Cholan Impex Private Limited',
    description: 'Terms and conditions governing website use and international trade enquiries with Cholan Impex.',
  },
};

export function useDocumentMeta(path: string) {
  useEffect(() => {
    const product = products.find(p => `/products/${p.id}` === path);
    const meta: MetaSpec = product
      ? {
        title: `${product.name} Exporter India, Specifications & MOQ | Cholan Impex`,
        description: `${product.name} (${product.grades}) from ${product.region}. ${product.description}`,
      }
      : ROUTE_META[path] || ROUTE_META['/'];

    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [path]);
}

export function loadGoogleAnalytics(measurementId: string) {
  if (!measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId) || typeof window === 'undefined') return;
  if (document.getElementById('ga-gtag-script')) return;

  const script = document.createElement('script');
  script.id = 'ga-gtag-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  const inline = document.createElement('script');
  inline.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}', { anonymize_ip: true });
  `;
  document.head.appendChild(inline);
}

export function initAnalyticsIfConsented() {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem('cholan_analytics_consent') === 'accepted' && companyInfo.gaMeasurementId) {
    loadGoogleAnalytics(companyInfo.gaMeasurementId);
  }
}
