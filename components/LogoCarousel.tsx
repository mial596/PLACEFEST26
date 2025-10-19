// components/LogoCarousel.tsx -> Now ProgramGuide.tsx

import React from 'react';
import { ProgramLogo } from '../types';

interface ProgramGuideProps {
  programs: ProgramLogo[];
  onProgramSelect: (program: ProgramLogo) => void;
}

const ProgramCard: React.FC<{ program: ProgramLogo; onSelect: () => void; }> = ({ program, onSelect }) => {
    return (
        <div 
            onClick={onSelect}
            className={`relative aspect-video rounded-lg overflow-hidden group transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl shadow-lg ${program.linkUrl ? 'cursor-pointer' : 'cursor-default'}`}
        >
            <img src={program.logoUrl} alt={program.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4">
                <h4 className="font-bold text-white text-lg group-hover:text-red-radish transition-colors">{program.name}</h4>
            </div>
            {program.isLive && (
                <div className="absolute top-2 right-2">
                    <span className="flex h-5 w-5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 items-center justify-center text-xs text-white font-bold">LIVE</span>
                    </span>
                </div>
            )}
             {program.linkUrl && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 bg-red-radish/80 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M6.3 5.18a1 1 0 011.4 0l6 4.5a1 1 0 010 1.64l-6 4.5a1 1 0 01-1.4-.82V6a1 1 0 01.3-.82z" />
                        </svg>
                    </div>
                </div>
            )}
        </div>
    )
}

export const ProgramGuide: React.FC<ProgramGuideProps> = ({ programs, onProgramSelect }) => {

  const handleProgramClick = (program: ProgramLogo) => {
    if (program.linkUrl) {
      onProgramSelect(program);
    }
  };

  return (
      // Moved outside main content area. Added padding for alignment and visual separation.
      <div className="py-16 border-t-2 border-genie px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-display text-center mb-12 text-white tracking-wider">
            Guía de <span className="text-thalassophile">Programas</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {programs.map((program, index) => (
                <ProgramCard 
                    key={`${program.id}-${index}`} 
                    program={program}
                    onSelect={() => handleProgramClick(program)}
                />
            ))}
        </div>
      </div>
  );
};