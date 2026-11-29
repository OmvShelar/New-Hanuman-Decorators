import { useSite } from '../../context/SiteContext';
import { resolveMediaUrl } from '../../utils/media';

/**
 * Bespoke SVG Brand Identity for NEW HANUMAN DECORATORS (न्यू हनुमान डेकोरेटर्स).
 * Supports 'main' (horizontal) and 'monogram' variants in 'dark' (for ivory) and 'light' (for burgundy).
 */
export default function NHDLogo({
  variant = 'main',
  tone = 'dark',
  showMarathi = true,
  className = '',
  size = 'md',
}) {
  const { settings } = useSite();

  const customLogoUrl =
    tone === 'light' ? settings?.logoLightUrl : settings?.logoDarkUrl;

  if (customLogoUrl && variant === 'main') {
    return (
      <img
        src={resolveMediaUrl(customLogoUrl)}
        alt={settings?.businessName || 'New Hanuman Decorators'}
        className={`object-contain ${size === 'lg' ? 'h-14' : size === 'sm' ? 'h-9' : 'h-11'} ${className}`}
      />
    );
  }

  const isLight = tone === 'light';
  const primaryColor = isLight ? '#F8F5EF' : '#4A1026';
  const accentColor = '#C5A15B';
  const secondaryTextColor = isLight ? '#E8D7B5' : '#681C35';

  const emblemSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const emblem = (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${emblemSizes[size] || emblemSizes.md} shrink-0`}
      aria-hidden="true"
    >
      {/* Outer Ornamental Octagonal Architectural Frame */}
      <path
        d="M40 4L56 10.5L69.5 24L76 40L69.5 56L56 69.5L40 76L24 69.5L10.5 56L4 40L10.5 24L24 10.5L40 4Z"
        stroke={accentColor}
        strokeWidth="1.5"
      />
      <circle
        cx="40"
        cy="40"
        r="29"
        stroke={accentColor}
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeDasharray="2 2.5"
      />
      {/* Royal Temple Crown Crest */}
      <path
        d="M40 12L44.2 17.8L50.5 15.2L47.6 22H32.4L29.5 15.2L35.8 17.8L40 12Z"
        fill={accentColor}
      />
      {/* Architectural N H D Monogram */}
      <text
        x="40"
        y="46.5"
        textAnchor="middle"
        fill={primaryColor}
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontWeight: 700,
          fontSize: '21px',
          letterSpacing: '0.06em',
        }}
      >
        NHD
      </text>
      {/* Lotus / Diya Flourish */}
      <path
        d="M27 54.5C32.5 58.2 47.5 58.2 53 54.5"
        stroke={accentColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="40" cy="60.5" r="2.1" fill={accentColor} />
    </svg>
  );

  if (variant === 'monogram') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{emblem}</div>;
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {emblem}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.14em] uppercase ${
            size === 'lg' ? 'text-xl sm:text-2xl' : size === 'sm' ? 'text-sm' : 'text-base sm:text-lg'
          }`}
          style={{ color: primaryColor }}
        >
          {settings?.businessName || 'New Hanuman Decorators'}
        </span>
        {showMarathi && (
          <span
            className="text-[11px] tracking-[0.18em] mt-1 font-medium"
            style={{ color: secondaryTextColor }}
          >
            {settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स'}
          </span>
        )}
      </div>
    </div>
  );
}
