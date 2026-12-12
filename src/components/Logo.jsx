import React from 'react';
import logoImg from '../assets/logo.webp';

const Logo = ({ className = "", size = "normal", showText = false, loading = "eager" }) => {
  const sizeClasses = {
    small: { class: "h-8 w-auto object-contain", width: 48, height: 32 },
    normal: { class: "h-[42px] max-h-[44px] w-auto object-contain", width: 66, height: 44 },
    large: { class: "h-16 w-auto object-contain", width: 96, height: 64 },
    hero: { class: "h-[160px] w-[240px] max-h-[160px] max-w-[240px] object-contain", width: 240, height: 160 },
    splash: { class: "h-24 w-auto object-contain", width: 144, height: 96 }
  };

  const currentSize = sizeClasses[size] || sizeClasses.normal;

  return (
    <div className={`inline-flex items-center gap-2.5 group select-none shrink-0 ${className}`}>
      <img
        src={logoImg}
        alt="S.KUMAR Light and Flower Decoration Logo"
        width={currentSize.width}
        height={currentSize.height}
        loading={loading}
        decoding="async"
        className={`${currentSize.class} transition-transform duration-300 group-hover:scale-[1.02]`}
      />
      {showText && (
        <div className="hidden md:flex flex-col">
          <span className="text-xs sm:text-sm font-bold font-display tracking-widest text-gold-gradient uppercase leading-none">
            S.KUMAR
          </span>
          <span className="text-[9px] sm:text-[10px] font-medium tracking-widest text-amber-300/80 uppercase leading-tight font-body mt-0.5">
            Light & Flower Decor
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
