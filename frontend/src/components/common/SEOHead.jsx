import { Helmet } from 'react-helmet-async';
import { useSite } from '../../context/SiteContext';
import { resolveMediaUrl } from '../../utils/media';

export default function SEOHead({
  pageKey = 'home',
  title: overrideTitle,
  description: overrideDescription,
  image: overrideImage,
  canonicalPath = '',
}) {
  const { settings, seo } = useSite();
  const pageSeo = seo?.[pageKey] || {};

  const title =
    overrideTitle ||
    pageSeo.metaTitle ||
    settings?.defaultSeoTitle ||
    'New Hanuman Decorators | Luxury Wedding & Event Decoration';

  const description =
    overrideDescription ||
    pageSeo.metaDescription ||
    settings?.defaultSeoDescription ||
    'Bespoke wedding mandaps, reception stages, haldi & mehendi styling, and luxury event architecture.';

  const ogTitle = pageSeo.ogTitle || title;
  const ogImage = resolveMediaUrl(
    overrideImage || pageSeo.ogImage || settings?.defaultOgImage || ''
  );

  const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '');
  const canonical = pageSeo.canonicalUrl || `${siteUrl}${canonicalPath}`;
  const favicon = settings?.faviconUrl ? resolveMediaUrl(settings.faviconUrl) : '/favicon.svg';

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: settings?.businessName || 'New Hanuman Decorators',
    alternateName: settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स',
    description,
    url: siteUrl,
    telephone: settings?.phone || '',
    email: settings?.email || '',
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings?.address || '',
      addressLocality: settings?.city || 'Pune',
      addressCountry: 'IN',
    },
    sameAs: [settings?.instagramUrl, settings?.facebookUrl, settings?.youtubeUrl].filter(Boolean),
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {pageSeo.metaKeywords && <meta name="keywords" content={pageSeo.metaKeywords} />}
      <link rel="canonical" href={canonical} />
      <link rel="icon" href={favicon} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={ogTitle} />
      <meta name="twitter:description" content={description} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {pageKey === 'home' && (
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      )}
    </Helmet>
  );
}
