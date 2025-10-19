// components/VotingArea.tsx
import React, { useState, useEffect } from 'react';
import { Song, SongStatus } from '../types';

// Helper to get voted songs from localStorage
const getVotedSongs = (): { [key: number]: number } => {
  try {
    const voted = localStorage.getItem('placefest_voted_songs');
    return voted ? JSON.parse(voted) : {};
  } catch (error) {
    return {};
  }
};

// Helper to set a voted song in localStorage
const setVotedSong = (songId: number, rating: number) => {
  const voted = getVotedSongs();
  voted[songId] = rating;
  localStorage.setItem('placefest_voted_songs', JSON.stringify(voted));
};

const Star: React.FC<{ filled: boolean, onMouseEnter?: () => void, onClick?: () => void, colorClass: string }> = ({ filled, onMouseEnter, onClick, colorClass }) => (
  <svg 
    onMouseEnter={onMouseEnter} 
    onClick={onClick}
    className={`w-7 h-7 cursor-pointer transition-transform transform hover:scale-125 ${filled ? colorClass : 'text-genie'}`} 
    fill="currentColor" 
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


export const VotingArea: React.FC<{
  songs: Song[];
  onVote: (songId: number, rating: number) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
  isVotingOpen: boolean;
}> = ({ songs, onVote, showToast, isVotingOpen }) => {
  const finalistSongs = songs.filter(song => song.status === SongStatus.FINALIST).sort((a, b) => b.publicScore - a.publicScore);
  const [hoverRating, setHoverRating] = useState<{ [key: number]: number }>({});
  const [votedSongs, setVotedSongs] = useState<{ [key: number]: number }>(getVotedSongs());

  useEffect(() => {
    setVotedSongs(getVotedSongs());
  }, []);

  const handleVote = (song: Song, rating: number) => {
    if (votedSongs[song.id]) {
      showToast('Ya has votado por esta canción.', 'error');
      return;
    }
    onVote(song.id, rating);
    setVotedSong(song.id, rating);
    setVotedSongs(prev => ({...prev, [song.id]: rating }));
    showToast(`¡Has calificado "${song.title}" con ${rating} estrellas!`, 'success');
  };

  if (!isVotingOpen) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center fade-in">
        <h2 className="text-5xl font-display mb-10 text-white tracking-wider">
          Zona de <span className="text-yellow-400">Votación</span>
        </h2>
        <div className="py-16 bg-galaxea rounded-lg">
          <p className="text-2xl text-gray-300">La votación se encuentra cerrada en este momento.</p>
          <p className="text-lg text-gray-400 mt-2">¡Vuelve pronto para apoyar a tu finalista favorito!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 fade-in">
      <h2 className="text-5xl font-display text-center mb-10 text-white tracking-wider">
        Vota por tu <span className="text-yellow-400">Ganador</span>
      </h2>
      {finalistSongs.length > 0 ? (
        <div className="max-w-4xl mx-auto space-y-4">
          {finalistSongs.map((song, index) => {
            const userVote = votedSongs[song.id];
            const displayRating = hoverRating[song.id] || userVote || 0;
            const hasVoted = !!userVote;

            return (
              <div
                key={song.id}
                className="bg-galaxea p-4 rounded-lg shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 border-l-4 border-transparent fade-in-up"
                style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
                onMouseLeave={() => setHoverRating(prev => ({ ...prev, [song.id]: 0 }))}
              >
                <div className="flex items-center gap-4 flex-grow w-full sm:w-auto">
                  <span className="text-2xl font-bold text-gray-500 w-8 text-center">{index + 1}</span>
                  <img src={song.imageUrl} alt={song.title} className="w-16 h-16 object-cover rounded-md" />
                  <div className="flex-grow">
                    <h3 className="font-bold text-lg text-white">{song.title}</h3>
                    <p className="text-sm text-gray-400">{song.artist}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          filled={star <= displayRating} 
                          colorClass={hasVoted ? 'text-blue-bobbin' : 'text-yellow-400'}
                          onMouseEnter={() => !hasVoted && setHoverRating(prev => ({...prev, [song.id]: star }))}
                          onClick={() => !hasVoted && handleVote(song, star)}
                        />
                      ))}
                    </div>
                    {hasVoted && <p className="text-xs text-blue-bobbin font-bold mt-1">¡Gracias por tu voto!</p>}
                  </div>
                  <div className="text-center w-24 p-2 rounded-lg bg-infinite-night">
                      <p className="text-2xl font-bold text-yellow-400">{song.publicScore.toFixed(1)}</p>
                      <p className="text-xs text-gray-400">{song.publicVoteCount} votos</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-galaxea rounded-lg">
          <p className="text-xl text-gray-400">Aún no hay canciones finalistas para votar.</p>
        </div>
      )}
    </div>
  );
};
