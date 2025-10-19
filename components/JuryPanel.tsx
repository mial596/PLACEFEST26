import React, { useState } from 'react';
import { Song, SongStatus, User, CastingStage } from '../types';

interface JuryPanelProps {
  songs: Song[];
  onScoreSong: (songId: number, score: number, juryId: string) => void;
  currentUser: User;
  castingStages: CastingStage[];
}

export const JuryPanel: React.FC<JuryPanelProps> = ({ songs, onScoreSong, currentUser, castingStages }) => {
  const [selectedCastingStageId, setSelectedCastingStageId] = useState<number | null>(null);
  const [scores, setScores] = useState<{ [key: number]: number }>({});

  const handleScoreChange = (songId: number, score: number) => {
    if (score >= 1 && score <= 10) {
      setScores(prev => ({ ...prev, [songId]: score }));
    } else if (isNaN(score)) {
      // FIX: Use functional update to correctly access previous state `prev`
      setScores(prev => {
        const newScores = {...prev};
        delete newScores[songId];
        return newScores;
      });
    }
  };

  const submitScore = (songId: number) => {
    const score = scores[songId];
    if (score && score >= 1 && score <= 10) {
      onScoreSong(songId, score, currentUser.sub);
      const newScores = {...scores};
      delete newScores[songId];
      setScores(newScores);
    }
  };
  
  const hasVoted = (song: Song) => song.juryScores.some(s => s.juryId === currentUser.sub);
  const getMyScore = (song: Song) => song.juryScores.find(s => s.juryId === currentUser.sub)?.score;

  const songsToReview = selectedCastingStageId
    ? songs.filter(s => s.castingStageId === selectedCastingStageId && s.status !== SongStatus.REJECTED && s.status !== SongStatus.FINALIST)
    : [];

  return (
    <div className="fade-in">
      <h2 className="text-5xl font-display text-center mb-10 text-white tracking-wider">
        Panel del <span className="text-blue-bobbin">Jurado</span>
      </h2>
      <div className="max-w-4xl mx-auto bg-galaxea p-6 rounded-lg shadow-2xl border border-genie">
        <div className="mb-6">
          <label htmlFor="casting-select" className="block text-sm font-medium text-gray-300 mb-2">Selecciona una Fase de Casting para Evaluar</label>
          <select
            id="casting-select"
            value={selectedCastingStageId || ''}
            onChange={(e) => setSelectedCastingStageId(e.target.value ? Number(e.target.value) : null)}
            className="w-full bg-infinite-night border border-genie rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-blue-bobbin focus:outline-none"
          >
            <option value="">-- Seleccionar Fase --</option>
            {castingStages.map(stage => (
              <option key={stage.id} value={stage.id}>{stage.name}</option>
            ))}
          </select>
        </div>

        {selectedCastingStageId ? (
          songsToReview.length > 0 ? (
            <div className="space-y-4">
              {songsToReview.map((song) => (
                <div key={song.id} className="bg-infinite-night p-4 rounded-lg flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 transition-colors hover:bg-black/20">
                  <div className="flex items-center gap-4 flex-grow">
                    <img src={song.imageUrl} alt={song.title} className="w-16 h-16 object-cover rounded-md flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-lg text-white">{song.title}</h3>
                      <p className="text-sm text-gray-400">{song.artist}</p>
                      <p className="text-xs text-gray-500 mt-1">Código: {song.castingCode}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-center sm:self-auto mt-3 sm:mt-0 flex-shrink-0">
                    {hasVoted(song) ? (
                       <div className="text-center p-2 rounded-lg bg-genie">
                          <p className="text-sm text-gray-400">Tu Voto</p>
                          <p className="text-2xl font-bold text-yellow-400">{getMyScore(song)}</p>
                      </div>
                    ) : (
                      <>
                        <input
                            type="number"
                            min="1"
                            max="10"
                            value={scores[song.id] || ''}
                            onChange={(e) => handleScoreChange(song.id, parseInt(e.target.value, 10))}
                            className="w-20 bg-galaxea border border-genie rounded-md py-2 px-3 text-white text-center font-bold text-lg focus:ring-2 focus:ring-blue-bobbin focus:outline-none"
                            placeholder="1-10"
                        />
                        <button
                            onClick={() => submitScore(song.id)}
                            disabled={!scores[song.id] || scores[song.id] < 1 || scores[song.id] > 10}
                            className="bg-blue-bobbin text-white font-bold py-2 px-4 rounded-lg hover:bg-thalassophile transition-all disabled:bg-gray-500 disabled:cursor-not-allowed"
                        >
                            Votar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-xl text-gray-400">No hay canciones pendientes de revisión en esta fase.</p>
            </div>
          )
        ) : (
          <div className="text-center py-10">
            <p className="text-xl text-gray-400">Por favor, selecciona una fase de casting para comenzar.</p>
          </div>
        )}
      </div>
    </div>
  );
};