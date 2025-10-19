import { useState } from 'react';
import { Song, SongStatus, User } from '../types';
import * as api from '../services/api';

export const useSongs = (
  initialSongs: Song[], 
  currentUser: User, 
  showToast: (message: string, type: 'success' | 'error') => void
) => {
  const [songs, setSongs] = useState<Song[]>(initialSongs);

  const handleAddSong = async (newSongData: Omit<Song, 'id' | 'status' | 'publicScore' | 'publicVoteCount' | 'submittedBy' | 'castingCode' | 'castingStageId' | 'juryScores'>) => {
    try {
      const newSong = await api.addSong(newSongData, currentUser);
      setSongs(prev => [newSong, ...prev]);
    } catch (error) {
      showToast('Error al añadir la canción', 'error');
    }
  };

  const handleVote = async (songId: number, rating: number) => {
    try {
      const updatedSong = await api.submitPublicVote(songId, rating);
      setSongs(songs.map(s => s.id === songId ? updatedSong : s));
    } catch (error) {
       showToast('Error al registrar el voto', 'error');
    }
  };

  const handleJuryScore = async (songId: number, score: number, juryId: string) => {
    try {
        const updatedSong = await api.submitJuryScore(songId, score, juryId);
        setSongs(songs.map(s => s.id === songId ? updatedSong : s));
        showToast('Puntuación registrada con éxito', 'success');
    } catch(e) {
        showToast('Error al registrar la puntuación', 'error');
    }
  };

  const handleUpdateSongStatus = async (songId: number, status: SongStatus) => {
    try {
        const updatedSong = await api.updateSongStatus(songId, status);
        setSongs(songs.map(s => s.id === songId ? updatedSong : s));
        showToast(`Estado de la canción actualizado a "${status}"`, 'success');
    } catch(e) {
        showToast('Error al actualizar el estado', 'error');
    }
  };

  const handleUpdateSongCasting = async (songId: number, castingStageId: number | null) => {
    try {
        const updatedSong = await api.updateSongCasting(songId, castingStageId);
        setSongs(s => s.map(song => (song.id === songId ? updatedSong : song)));
    } catch(e) {
        showToast('Error al actualizar la fase', 'error');
    }
  };
  
  const setSongList = (newSongs: Song[]) => {
      setSongs(newSongs);
  }

  return {
    songs,
    setSongList,
    handleAddSong,
    handleVote,
    handleJuryScore,
    handleUpdateSongStatus,
    handleUpdateSongCasting,
  };
};