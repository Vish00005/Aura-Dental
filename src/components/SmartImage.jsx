import React, { useState } from 'react';

/**
 * SmartImage provides a clean loading skeleton while the image fetches,
 * smoothly fades in on load, and renders a graceful fallback on error.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  style = {},
}) {
  const [status, setStatus] = useState('loading');

  return (
    <div className={`relative overflow-hidden bg-champagne-200 ${wrapperClassName}`}>
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-champagne-200 via-champagne-100 to-champagne-200 animate-pulse"
        />
      )}

      {status === 'error' ? (
        <div className="absolute inset-0 flex items-center justify-center bg-champagne-100 text-charcoal-subtle text-xs font-medium px-4 text-center">
          {alt}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          style={style}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`${className} transition-opacity duration-300 ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
