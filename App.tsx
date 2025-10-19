import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { SongGallery } from './components/SongGallery';
import { SongSubmissionForm } from './components/SongSubmissionForm';
import { VotingArea } from './components/VotingArea';
import { JuryPanel } from './components/JuryPanel';
import { AdminPanel } from './components/AdminPanel';
import { NewsFeed } from './components/NewsFeed';
import { NewsArticleView } from './components/NewsArticleView';
import { MusicPlayer } from './components/MusicPlayer';
import { ProgramGuide } from './components/LogoCarousel';
import { AffiliatesCarousel } from './components/SponsorsCarousel';
import { MerchPage } from './components/MerchPage';
import { ToastContainer } from './components/Toast';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { Song, NewsArticle, ProgramLogo, User, ROLES, ToastMessage, Role, SongStatus } from './types';
import { useAuth0 } from '@auth0/auth0-react';
import { useSongs } from './hooks/useSongs';
import { useContest } from './hooks/useContest';
import * as api from './services/api';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center h-screen bg-infinite-night">
        <div className="text-center">
            <h1 className="text-4xl font-display text-white tracking-widest uppercase">
                Place<span className="text-red-radish">Fest</span> 26
            </h1>
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-thalassophile mx-auto mt-8"></div>
            <p className="text-white mt-4">Cargando...</p>
        </div>
    </div>
);

export const App: React.FC = () => {
  const { user: auth0User, isAuthenticated } = useAuth0();
  const [isLoading, setIsLoading] = useState(true);
  
  // News State
  const [news, setNews] = useState<NewsArticle[]>([]);
  
  // UI State
  const [activeView, setActiveView] = useState('gallery');
  const [selectedArticleId, setSelectedArticleId] = useState<number | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<ProgramLogo | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const toastIdRef = useRef(0);

  // Music Player State
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // User State
  const [currentUser, setCurrentUser] = useState<User>({
    sub: 'guest-user',
    name: 'Invitado',
    email: '',
    role: ROLES.GUEST,
  });

  const showToast = (message: string, type: 'success' | 'error') => {
    const id = toastIdRef.current++;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 5000);
  };

  // --- Initialize Hooks with empty data first ---
  const { 
    songs, setSongList, handleAddSong, handleVote, handleJuryScore, 
    handleUpdateSongStatus, handleUpdateSongCasting
  } = useSongs([], currentUser, showToast);
  
  const { 
    programs, setPrograms, affiliates, setAffiliates, merchItems, setMerchItems, castingStages, isVotingOpen, isSubmissionsOpen, 
    setIsVotingOpen, setIsSubmissionsOpen, setContestState, setAllCastingStages, ...contestHandlers 
  } = useContest({
      programs: [], affiliates: [], merchItems: [], castingStages: [],
      isVotingOpen: false, isSubmissionsOpen: false
  }, showToast);

  // --- Fetch all initial data from API ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getInitialData();
        setSongList(data.songs);
        setNews(data.news);
        // FIX: Correctly set the initial state for programs, affiliates, and merch from the API response.
        setPrograms(data.programs);
        setAffiliates(data.affiliates);
        setMerchItems(data.merchItems);
        setAllCastingStages(data.castingStages);
        setContestState(data.contestState);
      } catch (error) {
        showToast('Error al cargar los datos del festival.', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array ensures this runs only once on mount

  // Sync Auth0 user with local currentUser for role management
  useEffect(() => {
    if (isAuthenticated && auth0User?.email) {
      let assignedRole: Role = ROLES.ARTIST; 
      if (auth0User.email === 'admin@placefest.com') {
        assignedRole = ROLES.ADMIN;
      } else if (auth0User.email === 'jury@placefest.com' || auth0User.email === 'jury2@placefest.com') {
        assignedRole = ROLES.JURY;
      }

      setCurrentUser({
        sub: auth0User.sub || 'auth0-user',
        name: auth0User.name || 'Usuario',
        email: auth0User.email,
        picture: auth0User.picture,
        role: assignedRole,
      });
    } else {
      setCurrentUser({ sub: 'guest-user', name: 'Invitado', email: '', role: ROLES.GUEST });
    }
  }, [isAuthenticated, auth0User]);

  const handlePlayPause = (song: Song) => {
    if (currentSong?.id === song.id) setIsPlaying(!isPlaying);
    else { setCurrentSong(song); setIsPlaying(true); }
  };
  
    // Define titles for each view
  const VIEW_TITLES: { [key: string]: string } = {
    gallery: 'PlaceFest 26',
    news: 'Últimas Noticias',
    vote: 'Votación Final',
    submit: 'Enviar Canción',
    jury: 'Panel del Jurado',
    admin: 'Panel de Administración',
    merch: 'Merch Oficial',
  };

  const currentPageTitle = selectedArticleId 
    ? news.find(a => a.id === selectedArticleId)?.title || 'Noticia'
    : VIEW_TITLES[activeView] || 'PlaceFest 26';

  const renderActiveView = () => {
    if (selectedArticleId) {
      const article = news.find(a => a.id === selectedArticleId);
      return article ? <NewsArticleView article={article} onBack={() => setSelectedArticleId(null)} /> : null;
    }

    switch (activeView) {
      case 'gallery': return <SongGallery songs={songs} castingStages={castingStages} onPlayPause={handlePlayPause} currentPlayingId={currentSong?.id} isPlaying={isPlaying} />;
      case 'news': return <NewsFeed articles={news} onSelectArticle={setSelectedArticleId} />;
      case 'vote': return <VotingArea songs={songs} onVote={handleVote} showToast={showToast} isVotingOpen={isVotingOpen} />;
      case 'submit':
        if (!isAuthenticated) return null;
        return isSubmissionsOpen ? <SongSubmissionForm onAddSong={handleAddSong} showToast={showToast} /> : (
          <div className="text-center py-20 fade-in">
            <h2 className="text-3xl font-bold text-white">Envíos Cerrados</h2>
            <p className="text-gray-400 mt-2">El período para enviar canciones ha finalizado.</p>
          </div>
        );
      case 'jury': return currentUser.role === ROLES.JURY ? <JuryPanel songs={songs} onScoreSong={handleJuryScore} currentUser={currentUser} castingStages={castingStages} /> : null;
      case 'admin': return currentUser.role === ROLES.ADMIN ? (
            <AdminPanel 
              songs={songs} 
              castingStages={castingStages} 
              programs={programs} 
              affiliates={affiliates}
              merchItems={merchItems}
              isVotingOpen={isVotingOpen}
              isSubmissionsOpen={isSubmissionsOpen} 
              onUpdateSongStatus={handleUpdateSongStatus}
              onUpdateSongCasting={handleUpdateSongCasting} 
              onToggleSubmissions={async (isOpen) => { await api.updateContestState({isSubmissionsOpen: isOpen}); setIsSubmissionsOpen(isOpen); }}
              onSetVotingStatus={async (isOpen) => { await api.updateContestState({isVotingOpen: isOpen}); setIsVotingOpen(isOpen); }}
              onAddCastingStage={contestHandlers.handleAddCastingStage}
              onUpdateCastingStage={contestHandlers.handleUpdateCastingStage} 
              onDeleteCastingStage={contestHandlers.handleDeleteCastingStage}
              // FIX: Removed `as any` casts as `contestHandlers` is now correctly typed.
              onAddProgram={contestHandlers.handleAddProgram} 
              onUpdateProgram={contestHandlers.handleUpdateProgram} 
              onDeleteProgram={contestHandlers.handleDeleteProgram}
              onAddAffiliate={contestHandlers.handleAddAffiliate}
              onUpdateAffiliate={contestHandlers.handleUpdateAffiliate}
              onDeleteAffiliate={contestHandlers.handleDeleteAffiliate}
              onAddMerch={contestHandlers.handleAddMerch}
              onUpdateMerch={contestHandlers.handleUpdateMerch}
              onDeleteMerch={contestHandlers.handleDeleteMerch}
            />
        ) : null;
      case 'merch': return <MerchPage merchItems={merchItems} />;
      default: return <SongGallery songs={songs} castingStages={castingStages} onPlayPause={handlePlayPause} currentPlayingId={currentSong?.id} isPlaying={isPlaying} />;
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-infinite-night text-gray-200 min-h-screen font-sans">
      <div className="flex">
        <Navigation 
          activeView={activeView} 
          setActiveView={setActiveView} 
          currentUser={currentUser}
          isOpen={isNavOpen}
          onClose={() => setIsNavOpen(false)}
        />
        
        <div className="flex-1 flex flex-col min-w-0 md:ml-64 pb-28">
          <Header title={currentPageTitle} onToggleNav={() => setIsNavOpen(!isNavOpen)} />
          <main className="flex-grow p-4 sm:p-6 lg:p-8">
            <div className={`w-full transition-opacity duration-300`}>
                {renderActiveView()}
            </div>
          </main>
          <ProgramGuide programs={programs} onProgramSelect={setSelectedProgram} />
          <AffiliatesCarousel affiliates={affiliates} />
        </div>
      </div>
      
      {isNavOpen && <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setIsNavOpen(false)}></div>}
      
      <MusicPlayer 
        currentSong={currentSong} 
        isPlaying={isPlaying} 
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onEnded={() => setIsPlaying(false)}
      />
      
      {selectedProgram && <VideoPlayerModal program={selectedProgram} onClose={() => setSelectedProgram(null)}/>}
      
      <ToastContainer toasts={toasts} />
    </div>
  );
};
