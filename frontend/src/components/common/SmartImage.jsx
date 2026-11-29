import { useState } from 'react';
import { resolveMediaUrl } from '../../utils/media';

export default function SmartImage({
  src,
  alt = 'New Hanuman Decorators',
  className = '',
  width = null,
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const resolved = resolveMediaUrl(src, width);

  if (!resolved || errored) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EFE6D5] text-[#681C35]/70 text-xs tracking-widest uppercase ${className}`}
      >
        New Hanuman Decorators
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE6D5] ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-[#E8D7B5]/45" />}
      <img
        src={resolved}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
