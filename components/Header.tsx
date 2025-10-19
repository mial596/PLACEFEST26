import React from 'react';

interface HeaderProps {
  title: string;
  onToggleNav: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onToggleNav }) => {
  return (
    <header className="sticky top-0 z-30 bg-infinite-night/80 backdrop-blur-md">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 border-b border-genie">
          {/* Dynamic Page Title */}
           <div className="flex items-center">
              <button onClick={onToggleNav} className="p-2 text-gray-300 hover:text-white md:hidden mr-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-2xl md:text-3xl font-display text-white tracking-wider uppercase">
                {title}
              </h1>
           </div>

          {/* Authentication Navigation is now in the sidebar */}
        </div>
      </div>
    </header>
  );
};
