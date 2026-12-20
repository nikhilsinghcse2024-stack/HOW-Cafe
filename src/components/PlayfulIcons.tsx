import React from 'react';

/** Playful code-built animated SVG icons respecting prefers-reduced-motion */

export const SteamingCupIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path d="M12 12c0-2 1.8-2.2 1.8-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="anim-steam text-[#C4623B]" />
    <path d="M17.5 12c0-2 1.8-2.2 1.8-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="anim-steam-delay text-[#B98B3E]" />
    <path d="M23 12c0-2 1.8-2.2 1.8-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="anim-steam-delay-2 text-[#C4623B]" />
    <path d="M8 15h17v7.5a6.5 6.5 0 0 1-6.5 6.5h-4A6.5 6.5 0 0 1 8 22.5V15Z" stroke="currentColor" strokeWidth="1.7" />
    <path d="M25 17.5h2a3 3 0 0 1 0 6h-2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M6.5 31h20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const BubblingGlassIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path d="M20 13 24 5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11 11h14l-1.8 19a2 2 0 0 1-2 1.8h-6.4a2 2 0 0 1-2-1.8L11 11Z" stroke="currentColor" strokeWidth="1.7" />
    <path d="M12.2 18h11.6" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.5" />
    <circle cx="16" cy="24" r="1.4" fill="currentColor" className="anim-bubble text-[#C4623B]" />
    <circle cx="20.5" cy="21" r="1.1" fill="currentColor" className="anim-bubble-delay text-[#B98B3E]" />
    <circle cx="18" cy="26.5" r="1.2" fill="currentColor" className="anim-bubble-delay-2 text-[#4F5D3A]" />
  </svg>
);

export const BouncingBurgerIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={`${className} anim-bounce-soft`} aria-hidden="true">
    <path d="M7 18c0-5.5 4.8-9 11-9s11 3.5 11 9H7Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <circle cx="13" cy="13.5" r="0.9" fill="currentColor" />
    <circle cx="18" cy="12" r="0.9" fill="currentColor" />
    <circle cx="23" cy="13.8" r="0.9" fill="currentColor" />
    <path d="M6 21.5h24" stroke="#4F5D3A" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M7 24.5h22a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

export const MeltingBrownieIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="7" y="13" width="22" height="15" rx="3" stroke="currentColor" strokeWidth="1.7" />
    <path d="M7 16.5c2 2.2 4 2.2 6 0s4-2.2 6 0 4 2.2 6 0 3-1 4 0" stroke="#C4623B" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="12" y="17" width="2.4" height="5.5" rx="1.2" fill="#C4623B" className="anim-drip" />
    <rect x="21" y="17" width="2.4" height="4.5" rx="1.2" fill="#B98B3E" className="anim-drip-delay" />
  </svg>
);

export const CategoryAnimatedIcon: React.FC<{ icon: string; className?: string }> = ({
  icon,
  className = 'w-6 h-6',
}) => {
  switch (icon) {
    case 'coffee':
    case 'cocoa':
      return <SteamingCupIcon className={className} />;
    case 'mojito':
    case 'shake':
    case 'coldcoffee':
    case 'bottle':
      return <BubblingGlassIcon className={className} />;
    case 'burger':
    case 'sandwich':
      return <BouncingBurgerIcon className={className} />;
    case 'brownie':
      return <MeltingBrownieIcon className={className} />;
    case 'pizza':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={`${className} anim-bounce-soft`} aria-hidden="true">
          <path d="M18 6 30 28a18 18 0 0 1-24 0L18 6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M8.5 24.5a14 14 0 0 0 19 0" stroke="#C4623B" strokeWidth="1.6" />
          <circle cx="16.5" cy="18" r="1.4" fill="currentColor" />
          <circle cx="21" cy="21" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'momo':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M13 11c0-1.6 1.2-2 1.2-3.6" stroke="#C4623B" strokeWidth="1.5" strokeLinecap="round" className="anim-steam" />
          <path d="M21 11c0-1.6 1.2-2 1.2-3.6" stroke="#B98B3E" strokeWidth="1.5" strokeLinecap="round" className="anim-steam-delay" />
          <path d="M6 25c0-6.5 5.4-11 12-11s12 4.5 12 11H6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M13 16c2 2.5 2.5 5.5 2.5 9M23 16c-2 2.5-2.5 5.5-2.5 9M18 14v11" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );
    case 'pasta':
    case 'noodles':
    case 'chinese':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
          <path d="M14 11c0-1.8 1.4-2 1.4-3.8" stroke="#C4623B" strokeWidth="1.5" strokeLinecap="round" className="anim-steam" />
          <path d="M21 11c0-1.8 1.4-2 1.4-3.8" stroke="#B98B3E" strokeWidth="1.5" strokeLinecap="round" className="anim-steam-delay" />
          <path d="M7 18h22a11 11 0 0 1-22 0Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 15.5c2-1.8 4-1.8 6 0s4 1.8 6 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={`${className} anim-bounce-soft`} aria-hidden="true">
          <circle cx="18" cy="18" r="10.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 19.5c2-2 10-2 12 0" stroke="#C4623B" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="15" cy="15.5" r="1" fill="currentColor" />
          <circle cx="21" cy="15.5" r="1" fill="currentColor" />
        </svg>
      );
  }
};
