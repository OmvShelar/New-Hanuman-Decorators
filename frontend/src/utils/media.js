const MEDIA_BASE =
  import.meta.env.VITE_MEDIA_BASE_URL ||
  (import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace(/\/api\/?$/, '')
    : '');

/**
 * Resolves relative /uploads/... URLs or applies Cloudinary width/format transformations.
 */
export function resolveMediaUrl(url, width = null) {
  if (!url) return '';
  if (url.startsWith('data:') || url.startsWith('blob:')) {
    return url;
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    if (width && url.includes('res.cloudinary.com') && url.includes('/upload/')) {
      return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_limit/`);
    }
    return url;
  }
  if (
    url.startsWith('/uploads/seed/') ||
    url.startsWith('/uploads/real/') ||
    url.startsWith('/uploads/brand/')
  ) {
    return url;
  }
  if (url.startsWith('/uploads')) {
    return `${MEDIA_BASE}${url}`;
  }
  return url;
}

export function buildWhatsAppUrl(whatsappNumber, customMessage) {
  const cleanNumber = String(whatsappNumber || '919800000000').replace(/[^0-9]/g, '');
  const message =
    customMessage ||
    'Hello New Hanuman Decorators, I am interested in your decoration services. Please share more details.';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
