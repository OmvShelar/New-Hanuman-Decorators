import { useSite } from '../../context/SiteContext';
import { resolveMediaUrl } from '../../utils/media';

/**
 * Brand Identity for NEW HANUMAN DECORATORS (Kolhapur • न्यू हनुमान डेकोरेटर्स),
 * faithfully adapted from the official @new_hanuman_decorators emblem:
 * stacked H / D monogram cradled in a symmetrical botanical vine flourish.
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
  const vineColor = isLight ? '#E8D7B5' : '#4A1026';
  const secondaryTextColor = isLight ? '#E8D7B5' : '#681C35';

  const emblemSizes = {
    sm: 'w-11 h-9',
    md: 'w-14 h-11',
    lg: 'w-20 h-16',
    xl: 'w-28 h-24',
  };

  const emblem = (
    <svg
      viewBox="0 0 120 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${emblemSizes[size] || emblemSizes.md} shrink-0`}
      aria-hidden="true"
    >
      {/* Stacked H / D Monogram */}
      <text
        x="60"
        y="29"
        textAnchor="middle"
        fill={primaryColor}
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontWeight: 600,
          fontSize: '23px',
          letterSpacing: '0.04em',
        }}
      >
        H
      </text>
      <line
        x1="50"
        y1="35"
        x2="70"
        y2="35"
        stroke={accentColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <text
        x="60"
        y="56"
        textAnchor="middle"
        fill={primaryColor}
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontWeight: 600,
          fontSize: '23px',
          letterSpacing: '0.04em',
        }}
      >
        D
      </text>

      {/* Symmetrical Botanical Vine & Leaf Flourish */}
      {/* Left Sweeping Stem */}
      <path
        d="M52 72C41 64 26 63 14 53"
        stroke={vineColor}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M66 78C56 84 42 82 39 73C37 66 44 61 50 65C55 68 58 73 66 78Z"
        stroke={vineColor}
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M42 54C36 45 38 35 44 29"
        stroke={vineColor}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Left Leaves */}
      <ellipse cx="13" cy="51" rx="4.2" ry="1.9" transform="rotate(-24 13 51)" fill={accentColor} />
      <ellipse cx="21" cy="59" rx="3.8" ry="1.8" transform="rotate(15 21 59)" fill={vineColor} />
      <ellipse cx="26" cy="50" rx="3.8" ry="1.8" transform="rotate(-48 26 50)" fill={vineColor} />
      <ellipse cx="33" cy="43" rx="3.6" ry="1.7" transform="rotate(-35 33 43)" fill={accentColor} />
      <ellipse cx="42" cy="30" rx="3.4" ry="1.6" transform="rotate(-70 42 30)" fill={vineColor} />
      <ellipse cx="47" cy="35" rx="3.2" ry="1.5" transform="rotate(-15 47 35)" fill={accentColor} />
      {/* Left Lower Rosette Leaves */}
      <circle cx="48" cy="74" r="2.1" fill={accentColor} />
      <ellipse cx="44" cy="70" rx="2.6" ry="1.3" transform="rotate(-35 44 70)" fill={vineColor} />
      <ellipse cx="52" cy="70" rx="2.6" ry="1.3" transform="rotate(35 52 70)" fill={vineColor} />

      {/* Right Sweeping Stem (Mirrored) */}
      <path
        d="M68 72C79 64 94 63 106 53"
        stroke={vineColor}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M54 78C64 84 78 82 81 73C83 66 76 61 70 65C65 68 62 73 54 78Z"
        stroke={vineColor}
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M78 54C84 45 82 35 76 29"
        stroke={vineColor}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Right Leaves */}
      <ellipse cx="107" cy="51" rx="4.2" ry="1.9" transform="rotate(24 107 51)" fill={accentColor} />
      <ellipse cx="99" cy="59" rx="3.8" ry="1.8" transform="rotate(-15 99 59)" fill={vineColor} />
      <ellipse cx="94" cy="50" rx="3.8" ry="1.8" transform="rotate(48 94 50)" fill={vineColor} />
      <ellipse cx="87" cy="43" rx="3.6" ry="1.7" transform="rotate(35 87 43)" fill={accentColor} />
      <ellipse cx="78" cy="30" rx="3.4" ry="1.6" transform="rotate(70 78 30)" fill={vineColor} />
      <ellipse cx="73" cy="35" rx="3.2" ry="1.5" transform="rotate(15 73 35)" fill={accentColor} />
      {/* Right Lower Rosette Leaves */}
      <circle cx="72" cy="74" r="2.1" fill={accentColor} />
      <ellipse cx="76" cy="70" rx="2.6" ry="1.3" transform="rotate(35 76 70)" fill={vineColor} />
      <ellipse cx="68" cy="70" rx="2.6" ry="1.3" transform="rotate(-35 68 70)" fill={vineColor} />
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
            className="text-[10px] sm:text-[11px] tracking-[0.18em] mt-1 font-medium"
            style={{ color: secondaryTextColor }}
          >
            {settings?.city ? settings.city.split(',')[0] : 'Kolhapur'} •{' '}
            {settings?.marathiName || 'न्यू हनुमान डेकोरेटर्स'}
          </span>
        )}
      </div>
    </div>
  );
}
