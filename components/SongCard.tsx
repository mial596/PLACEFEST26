// components/SongCard.tsx

import React from 'react';
import { Song } from '../types';

interface SongCardProps {
  song: Song;
  onPlayPause: (song: Song) => void;
  currentPlayingId: number | null | undefined;
  isPlaying: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const SongCard: React.FC<SongCardProps> = ({ song, onPlayPause, currentPlayingId, isPlaying, className, style }) => {
  const isCurrentlyPlaying = currentPlayingId === song.id && isPlaying;

  return (
    <div 
      className={`rounded-lg overflow-hidden transition-all duration-300 group relative ${className || ''}`}
      style={style}
    >
      <div className="relative aspect-square">
        <img src={song.imageUrl} alt={song.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div 
          className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
          onClick={() => onPlayPause(song)}
        >
          <div className="w-16 h-16 bg-red-radish/80 rounded-full flex items-center justify-center text-white transform transition-transform hover:scale-110 active:scale-95 backdrop-blur-sm">
            {isCurrentlyPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                <path d="M5 7.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v5a.5.5 0 01-.5.5h-2a.5.5 0 01-.5-.5v-5zM12.5 7a.5.5 0 00-.5.5v5a.5.5 0 00.5.5h2a.5.5 0 00.5-.5v-5a.5.5 0 00-.5-.5h-2z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                <path d="M6.3 5.18a1 1 0 011.4 0l6 4.5a1 1 0 010 1.64l-6 4.5a1 1 0 01-1.4-.82V6a1 1 0 01.3-.82z" />
              </svg>
            )}
          </div>
        </div>
         <div className="absolute top-2 left-2 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm">
            {song.castingCode}
        </div>
      </div>
      <div className="pt-3">
        <h3 className="font-bold text-md text-white truncate" title={song.title}>{song.title}</h3>
        <p className="text-sm text-gray-400 truncate" title={song.artist}>{song.artist}</p>
      </div>
    </div>
  );
};