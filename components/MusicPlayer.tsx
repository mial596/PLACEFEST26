// components/MusicPlayer.tsx

import React, { useEffect, useRef, useState } from 'react';
import { Song } from '../types';

interface MusicPlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onEnded: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ currentSong, isPlaying, onPlayPause, onEnded }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Error playing audio:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);
  
  useEffect(() => {
      if (audioRef.current && currentSong) {
        audioRef.current.src = currentSong.audioUrl;
        setProgress(0);
        if (isPlaying) {
            audioRef.current.play().catch(e => console.error("Error playing audio on song change:", e));
        }
      }
  }, [currentSong])


  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const newProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      if(!isNaN(newProgress)) {
         setProgress(newProgress);
         setCurrentTime(audioRef.current.currentTime);
      }
    }
  };

  const handleLoadedMetadata = () => {
      if(audioRef.current) {
          setDuration(audioRef.current.duration);
      }
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (audioRef.current) {
          audioRef.current.currentTime = (Number(e.target.value) / 100) * duration;
      }
  }

  const formatTime = (time: number) => {
      if (isNaN(time) || time === 0) return '0:00';
      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);
      return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }


  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 music-player-enter md:ml-64">
        <div className="bg-galaxea/80 backdrop-blur-lg border-t-2 border-red-radish">
            <div className="flex flex-col sm:flex-row items-center p-3 gap-3">
                <div className="flex items-center gap-4 w-full sm:w-auto sm:max-w-xs">
                    <img src={currentSong.imageUrl} alt={currentSong.title} className="w-14 h-14 object-cover rounded-md flex-shrink-0" />
                    <div className="flex-grow overflow-hidden">
                        <p className="font-bold text-white truncate">{currentSong.title}</p>
                        <p className="text-sm text-gray-400 truncate">{currentSong.artist}</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-4 w-full sm:flex-grow justify-center sm:justify-start">
                    <button 
                        onClick={onPlayPause}
                        className="w-12 h-12 bg-red-radish rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors flex-shrink-0 order-2 sm:order-1"
                    >
                        {isPlaying ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                               <path d="M5.75 4.5a.75.75 0 00-.75.75v10.5a.75.75 0 001.5 0V5.25A.75.75 0 005.75 4.5zm7.5 0a.75.75 0 00-.75.75v10.5a.75.75 0 001.5 0V5.25a.75.75 0 00-.75-.75z" />
                            </svg>
                        ) : (
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M6.3 5.18a1 1 0 011.4 0l6 4.5a1 1 0 010 1.64l-6 4.5a1 1 0 01-1.4-.82V6a1 1 0 01.3-.82z" />
                            </svg>
                        )}
                    </button>
                    <div className="flex items-center gap-2 w-full order-1 sm:order-2">
                        <span className="text-xs text-gray-400 w-10 text-right">{formatTime(currentTime)}</span>
                        <input
                            type="range"
                            value={progress || 0}
                            onChange={handleProgressChange}
                            className="w-full h-1 bg-genie rounded-lg appearance-none cursor-pointer"
                            style={{ backgroundSize: `${progress || 0}% 100%` }}
                        />
                        <span className="text-xs text-gray-400 w-10">{formatTime(duration)}</span>
                    </div>
                </div>
                <audio 
                    ref={audioRef} 
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={onEnded}
                    src={currentSong.audioUrl}
                />
            </div>
        </div>
    </div>
  );
};
