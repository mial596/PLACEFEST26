// components/SponsorsCarousel.tsx -> Now AffiliatesCarousel.tsx

import React from 'react';
import { Affiliate } from '../types';

interface AffiliatesCarouselProps {
  affiliates: Affiliate[];
}

export const AffiliatesCarousel: React.FC<AffiliatesCarouselProps> = ({ affiliates }) => {
  if (affiliates.length === 0) return null;
  
  // Duplicate the array for a seamless infinite scroll effect
  const extendedAffiliates = [...affiliates, ...affiliates];

  return (
      <div className="py-8 bg-infinite-night/50 border-t-2 border-genie">
        <h3 className="text-center font-display text-2xl text-white tracking-wider uppercase mb-6">Afiliados Oficiales</h3>
        <div className="relative w-full overflow-hidden group">
          <div className="flex animate-infinite-scroll group-hover:animate-pause">
            {extendedAffiliates.map((affiliate, index) => (
              <a 
                key={`${affiliate.id}-${index}`} 
                href={affiliate.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={affiliate.name}
                className="flex-shrink-0 w-48 h-24 mx-8 flex items-center justify-center relative transition-transform transform hover:scale-110"
              >
                <img
                  src={affiliate.logoUrl}
                  alt={affiliate.name}
                  className="max-w-full max-h-full object-contain transition-all duration-300"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
  );
};