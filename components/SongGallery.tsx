// components/SongGallery.tsx

import React, { useState, useMemo } from 'react';
import { Song, SongStatus, CastingStage } from '../types';
import { SongCard } from './SongCard';

interface SongGalleryProps {
  songs: Song[];
  castingStages: CastingStage[];
  onPlayPause: (song: Song) => void;
  currentPlayingId?: number | null;
  isPlaying: boolean;
}

const SONGS_PER_PAGE = 12;

const Hero = () => (
  <div className="text-center py-16 md:py-24 px-4 fade-in">
    <h1 className="text-6xl md:text-8xl font-display text-white tracking-widest uppercase">
      Place<span className="text-red-radish">Fest</span> 26
    </h1>
    <p className="mt-4 text-lg md:text-xl text-blue-bobbin max-w-2xl mx-auto">
      Descubre los sonidos que definirán el mañana. Vota por tus favoritos y sé parte de la historia.
    </p>
  </div>
);

export const SongGallery: React.FC<SongGalleryProps> = ({ songs, castingStages, onPlayPause, currentPlayingId, isPlaying }) => {
  const [activeStageId, setActiveStageId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const approvedSongs = useMemo(() => 
    songs.filter(song => song.status === SongStatus.APPROVED || song.status === SongStatus.FINALIST),
  [songs]);

  const filteredSongs = useMemo(() => {
    return approvedSongs
      .filter(song => {
        // Filter by casting stage
        if (activeStageId === null) return true;
        return song.castingStageId === activeStageId;
      })
      .filter(song => {
        // Filter by search term
        const term = searchTerm.toLowerCase();
        return song.title.toLowerCase().includes(term) || song.artist.toLowerCase().includes(term);
      });
  }, [approvedSongs, activeStageId, searchTerm]);

  const totalPages = Math.ceil(filteredSongs.length / SONGS_PER_PAGE);
  const paginatedSongs = filteredSongs.slice((currentPage - 1) * SONGS_PER_PAGE, currentPage * SONGS_PER_PAGE);

  const handleStageFilter = (stageId: number | null) => {
    setActiveStageId(stageId);
    setCurrentPage(1); // Reset to first page on filter change
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  }

  return (
    <div className="fade-in">
      <Hero />
      <div className="border-t-2 border-genie pt-12">
        <h2 className="text-4xl md:text-5xl font-display text-center mb-8 text-white tracking-wider">
          Galería de <span className="text-thalassophile">Canciones</span>
        </h2>
        
        {/* Filters and Search */}
        <div className="mb-10 p-4 bg-galaxea/50 rounded-lg border border-genie flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-grow flex flex-wrap gap-2 items-center">
            <span className="font-bold text-gray-300 mr-2">Filtrar por:</span>
            <button
              onClick={() => handleStageFilter(null)}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeStageId === null ? 'bg-red-radish text-white' : 'bg-genie text-gray-300 hover:bg-red-radish/80'}`}
            >
              Todas
            </button>
            {castingStages.map(stage => (
              <button
                key={stage.id}
                onClick={() => handleStageFilter(stage.id)}
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${activeStageId === stage.id ? 'bg-red-radish text-white' : 'bg-genie text-gray-300 hover:bg-red-radish/80'}`}
              >
                {stage.name}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-auto">
             <input
              type="text"
              placeholder="Buscar por título o artista..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full md:w-64 bg-infinite-night border border-genie rounded-md py-2 pl-10 pr-4 text-white focus:ring-2 focus:ring-red-radish focus:outline-none transition-colors"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
        </div>
        
        {/* Songs Grid */}
        {paginatedSongs.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-6 md:gap-8">
              {paginatedSongs.map((song, index) => (
                <SongCard
                  key={song.id}
                  song={song}
                  onPlayPause={onPlayPause}
                  currentPlayingId={currentPlayingId}
                  isPlaying={isPlaying}
                  className="fade-in-up"
                  style={{ animationDelay: `${index * 70}ms`, opacity: 0 }}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-genie rounded-md text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-radish transition-colors"
                >
                  Anterior
                </button>
                <span className="font-bold text-gray-300">
                  Página {currentPage} de {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-genie rounded-md text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-radish transition-colors"
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-galaxea rounded-lg">
            <p className="text-xl text-gray-400">No se encontraron canciones con los filtros actuales.</p>
          </div>
        )}
      </div>
    </div>
  );
};
