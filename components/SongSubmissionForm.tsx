// components/SongSubmissionForm.tsx
import React, { useState } from 'react';
import { Song } from '../types';
import { generateSongDescription } from '../services/geminiService';

interface SongSubmissionFormProps {
  // FIX: The `Omit` type for the `onAddSong` prop was incorrect. It used a non-existent `votes` property. It has been updated to correctly omit `publicScore` and `publicVoteCount`, which are handled by the `useSongs` hook, resolving the type error.
  onAddSong: (song: Omit<Song, 'id' | 'status' | 'publicScore' | 'publicVoteCount' | 'submittedBy' | 'castingCode' | 'castingStageId' | 'juryScores'>) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export const SongSubmissionForm: React.FC<SongSubmissionFormProps> = ({ onAddSong, showToast }) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !artist || !imageUrl || !audioUrl) {
      showToast('Por favor, completa todos los campos.', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      const description = await generateSongDescription(title, artist);
      onAddSong({ title, artist, imageUrl, audioUrl, description });
      showToast('¡Canción enviada con éxito!', 'success');
      setTitle('');
      setArtist('');
      setImageUrl('');
      setAudioUrl('');
    } catch (error) {
      showToast('Error al enviar la canción.', 'error');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fade-in">
      <h2 className="text-5xl font-display text-center mb-10 text-white tracking-wider">
        Enviar <span className="text-red-radish">Canción</span>
      </h2>
      <div className="max-w-2xl mx-auto bg-galaxea p-8 rounded-lg shadow-2xl border border-genie">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">Título de la Canción</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-infinite-night border border-genie rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-red-radish focus:outline-none transition-colors"
              placeholder="Ej: Noches de Verano"
            />
          </div>
          <div>
            <label htmlFor="artist" className="block text-sm font-medium text-gray-300 mb-2">Artista</label>
            <input
              type="text"
              id="artist"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              className="w-full bg-infinite-night border border-genie rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-red-radish focus:outline-none transition-colors"
              placeholder="Ej: Los Sonidos"
            />
          </div>
          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-300 mb-2">URL de la Imagen (Portada)</label>
            <input
              type="url"
              id="imageUrl"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-infinite-night border border-genie rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-red-radish focus:outline-none transition-colors"
              placeholder="https://example.com/image.jpg"
            />
          </div>
          <div>
            <label htmlFor="audioUrl" className="block text-sm font-medium text-gray-300 mb-2">URL del Audio (MP3)</label>
            <input
              type="url"
              id="audioUrl"
              value={audioUrl}
              onChange={(e) => setAudioUrl(e.target.value)}
              className="w-full bg-infinite-night border border-genie rounded-md py-2 px-4 text-white focus:ring-2 focus:ring-red-radish focus:outline-none transition-colors"
              placeholder="https://example.com/song.mp3"
            />
          </div>
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-radish text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 transition-all disabled:bg-gray-500 disabled:cursor-not-allowed transform hover:scale-105 flex items-center justify-center"
            >
              {isSubmitting && <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>}
              {isSubmitting ? 'Enviando...' : 'Enviar Canción'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};