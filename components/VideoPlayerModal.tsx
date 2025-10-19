// components/VideoPlayerModal.tsx

import React, { useEffect, useRef } from 'react';
import { ProgramLogo } from '../types';

interface VideoPlayerModalProps {
  program: ProgramLogo;
  onClose: () => void;
}

const getEmbedUrl = (url: string): string | null => {
    try {
        if (url.toLowerCase().endsWith('.mp4')) {
            return url;
        }

        const urlObj = new URL(url);
        if (urlObj.hostname.includes('youtube.com') || urlObj.hostname.includes('youtu.be')) {
            const videoId = urlObj.searchParams.get('v') || urlObj.pathname.split('/').pop();
            return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        }
        if (urlObj.hostname.includes('twitch.tv')) {
            const channel = urlObj.pathname.split('/').pop();
            return `https://player.twitch.tv/?channel=${channel}&parent=${window.location.hostname}&autoplay=true`;
        }
        if (urlObj.hostname.includes('vimeo.com')) {
             const videoId = urlObj.pathname.split('/').pop();
             return `https://player.vimeo.com/video/${videoId}?autoplay=1`;
        }
    } catch (e) {
        console.error("Invalid URL for embedding:", url, e);
        return null;
    }
    return url; 
};

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ program, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const embedUrl = program.linkUrl ? getEmbedUrl(program.linkUrl) : null;
  const isDirectVideo = embedUrl && embedUrl.toLowerCase().endsWith('.mp4');


  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 fade-in" onClick={onClose}>
      <div 
        ref={modalRef} 
        className="w-full max-w-4xl bg-infinite-night rounded-2xl shadow-2xl border border-genie overflow-hidden music-player-enter relative"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <div className="p-4 flex justify-between items-center bg-galaxea">
            <h3 className="text-xl font-bold text-white">{program.name}</h3>
            <button onClick={onClose} className="w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-red-radish transition-colors text-2xl leading-none">
                &times;
            </button>
        </div>
        <div className="aspect-video bg-black">
            {embedUrl ? (
                isDirectVideo ? (
                    <video
                        src={embedUrl}
                        controls
                        autoPlay
                        className="w-full h-full"
                    >
                        Tu navegador no soporta el tag de video.
                    </video>
                ) : (
                    <iframe
                        src={embedUrl}
                        title={program.name}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                    ></iframe>
                )
            ) : (
                 <div className="w-full h-full flex flex-col items-center justify-center text-center p-8">
                    <h3 className="text-2xl text-white mb-4">Error de Reproducción</h3>
                    <p className="text-gray-300">El enlace de video para "{program.name}" no es válido o no se puede reproducir.</p>
                 </div>
            )}
        </div>
      </div>
    </div>
  );
};