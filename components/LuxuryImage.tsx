import React, { useState, useEffect, useRef } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
  isDarkMode?: boolean;
  fallbackTitle?: string;
  style?: React.CSSProperties;
}

const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  isDarkMode = true,
  fallbackTitle = 'Avaeventos',
  style
}) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setStatus('loading');

    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setStatus('loaded');
    }
  }, [src]);

  const handleLoad = () => {
    setStatus('loaded');
  };

  const handleError = () => {
    setStatus('fallback');
  };

  return (
    <div className={`relative w-full h-full overflow-hidden ${wrapperClassName}`}>
      {/* Animação de espera elegante enquanto a imagem carrega (ideal para internet lenta) */}
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-10 skeleton-shimmer flex flex-col items-center justify-center transition-opacity duration-500 ${
            isDarkMode
              ? 'bg-gradient-to-br from-[#161410] via-[#1c1914] to-[#12100d]'
              : 'bg-gradient-to-br from-[#f6f1e7] via-[#ede4d3] to-[#f8f5ef]'
          }`}
        >
          <div className="relative w-12 h-12 flex items-center justify-center mb-2.5">
            <div className="absolute inset-0 rounded-full border-2 border-gold/20 border-t-gold animate-spin" />
            <span className="font-serif text-gold text-lg font-bold select-none">A</span>
          </div>
          <span className="text-[9px] uppercase tracking-[0.28em] text-gold/75 font-semibold">
            A carregar...
          </span>
        </div>
      )}

      {/* Placeholder discreto da marca se a imagem não existir */}
      {status === 'fallback' ? (
        <div
          aria-label={alt}
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center ${
            isDarkMode
              ? 'bg-gradient-to-br from-[#181510] via-[#12100d] to-[#0c0b09] text-gray-300'
              : 'bg-gradient-to-br from-[#f8f4ec] via-[#efe8da] to-[#f9f6f0] text-gray-700'
          }`}
        >
          <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center mb-2 bg-gold/10">
            <span className="font-serif text-gold text-xl font-bold select-none">A</span>
          </div>
          <span className="font-serif text-sm font-bold text-gold tracking-wide">{fallbackTitle}</span>
        </div>
      ) : (
        <img
          key={src}
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={handleLoad}
          onError={handleError}
          style={style}
          className={`transition-opacity duration-700 ease-out ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
};

export default LuxuryImage;
