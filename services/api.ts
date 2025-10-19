// services/api.ts
// This file simulates a backend API. In a real Vercel app, this would
// be replaced with fetch calls to your Vercel Serverless Functions.

import { 
  Song, SongStatus, NewsArticle, ProgramLogo, CastingStage, Affiliate, MerchItem, User 
} from '../types';

// --- MOCK DATABASE ---
// In a real app, this data would live in your PostgreSQL database.
let MOCK_CASTING_STAGES: CastingStage[] = [
    { id: 1, name: 'Clasificatorias' },
    { id: 2, name: 'Semifinal' },
    { id: 3, name: 'Gala Final' },
];

let MOCK_SONGS: Song[] = [
  {
    id: 1,
    title: 'Eco Cósmico',
    artist: 'Oriones',
    imageUrl: 'https://picsum.photos/seed/song1/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    description: 'Un viaje sónico a través de nebulosas distantes y ritmos pulsantes que te harán flotar.',
    status: SongStatus.APPROVED,
    publicScore: 4.2,
    publicVoteCount: 30,
    submittedBy: 'artist-456',
    castingCode: '26001',
    castingStageId: 1,
    juryScores: [{ juryId: 'jury-789', score: 8 }, { juryId: 'jury-987', score: 7 }],
  },
  {
    id: 2,
    title: 'Sirenas de Neón',
    artist: 'Cyberwave',
    imageUrl: 'https://picsum.photos/seed/song2/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    description: 'Las calles de una ciudad futurista cobran vida con sintetizadores nostálgicos y un bajo que te atrapa.',
    status: SongStatus.FINALIST,
    publicScore: 4.8,
    publicVoteCount: 152,
    submittedBy: 'artist-456',
    castingCode: '26002',
    castingStageId: 3,
    juryScores: [{ juryId: 'jury-789', score: 9 }, { juryId: 'jury-987', score: 10 }],
  },
  {
    id: 3,
    title: 'Ritual del Sol',
    artist: 'Terra Mística',
    imageUrl: 'https://picsum.photos/seed/song3/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    description: 'Una celebración de la vida con percusiones tribales y melodías que evocan amaneceres dorados.',
    status: SongStatus.APPROVED,
    publicScore: 3.9,
    publicVoteCount: 25,
    submittedBy: 'artist-456',
    castingCode: '26003',
    castingStageId: 1,
    juryScores: [{ juryId: 'jury-789', score: 7 }],
  },
  {
    id: 4,
    title: 'Corazón de Cromo',
    artist: 'Androide Enamorado',
    imageUrl: 'https://picsum.photos/seed/song4/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    description: 'Una balada robótica sobre el amor encontrado en un mundo de circuitos y metal.',
    status: SongStatus.PENDING,
    publicScore: 0,
    publicVoteCount: 0,
    submittedBy: 'artist-456',
    castingCode: '26004',
    castingStageId: 1,
    juryScores: [],
  },
   {
    id: 5,
    title: 'Gravedad Cero',
    artist: 'Estrella Fugaz',
    imageUrl: 'https://picsum.photos/seed/song5/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    description: 'Siente la libertad del espacio con este himno pop electrónico que desafía la gravedad.',
    status: SongStatus.FINALIST,
    publicScore: 4.6,
    publicVoteCount: 210,
    submittedBy: 'artist-456',
    castingCode: '26005',
    castingStageId: 3,
    juryScores: [{ juryId: 'jury-789', score: 10 }, { juryId: 'jury-987', score: 9 }],
  },
   {
    id: 6,
    title: 'Jungla de Asfalto',
    artist: 'Fieras Urbanas',
    imageUrl: 'https://picsum.photos/seed/song6/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    description: 'El rugido de la ciudad se convierte en un rock potente y crudo que te hará mover la cabeza.',
    status: SongStatus.REJECTED,
    publicScore: 0,
    publicVoteCount: 0,
    submittedBy: 'artist-456',
    castingCode: '26006',
    castingStageId: null,
    juryScores: [{ juryId: 'jury-789', score: 4 }],
  }
];

let MOCK_NEWS: NewsArticle[] = [
    {
        id: 1,
        title: '¡Comienza la cuenta atrás para PlaceFest 26!',
        summary: 'El festival más esperado del año calienta motores. Conoce las fechas clave, los primeros artistas confirmados y cómo participar en el evento que definirá el sonido del mañana.',
        content: 'La emoción es palpable en el aire. PlaceFest 26 ha anunciado oficialmente sus fechas, marcando el inicio de lo que promete ser una edición inolvidable. Del 15 al 18 de agosto, la ciudad vibrará con la mejor música emergente. Los organizadores han prometido un cartel diverso y lleno de sorpresas, con un fuerte enfoque en la innovación y la creatividad. "Este año, queremos superar todas las expectativas. Estamos buscando sonidos frescos, propuestas atrevidas que rompan esquemas", comentó la directora del festival. La convocatoria para artistas ya está abierta, y se espera una participación récord. Además, se han anunciado nuevas áreas temáticas y experiencias inmersivas que llevarán el festival a otro nivel. ¡Prepara tus oídos y tu espíritu para PlaceFest 26!',
        imageUrl: 'https://picsum.photos/seed/news1/800/450',
        date: '2024-07-10T10:00:00Z',
    },
    {
        id: 2,
        title: 'El Jurado de PlaceFest 26: Estrellas consagradas en busca de nuevos talentos',
        summary: 'Un panel de expertos de renombre internacional tendrá la difícil tarea de seleccionar a los finalistas de esta edición. Conoce a las figuras que decidirán el futuro de la música.',
        content: 'PlaceFest 26 se enorgullece en presentar a su jurado de lujo. Este año, el panel está compuesto por la legendaria productora musical Elena Ríos, el multiinstrumentista y pionero del rock alternativo Javier "El Mago" Torres, y la aclamada crítica de música y curadora de tendencias, Sofía Luna. Juntos, aportan décadas de experiencia y un oído infalible para el talento. "Buscamos autenticidad y pasión. No nos importa el género, sino la honestidad en la propuesta artística", afirmó Ríos en la conferencia de prensa. La inclusión de estas tres figuras garantiza un proceso de selección riguroso y justo, y añade un prestigio inmenso al concurso. Los artistas participantes tendrán la oportunidad única de que su música sea escuchada y valorada por verdaderos íconos de la industria.',
        imageUrl: 'https://picsum.photos/seed/news2/800/450',
        date: '2024-07-15T12:30:00Z',
    },
];

let MOCK_PROGRAMS: ProgramLogo[] = [
    { id: 1, name: 'Main Stage Live', logoUrl: 'https://picsum.photos/seed/logo1/400/225', linkUrl: 'https://www.youtube.com/watch?v=jfKfPfyJRdk', isLive: true },
    { id: 2, name: 'Acoustic Sessions', logoUrl: 'https://picsum.photos/seed/logo2/400/225', linkUrl: 'https://vimeo.com/56972824', isLive: false },
    { id: 3, name: 'DJ Set Zone', logoUrl: 'https://picsum.photos/seed/logo3/400/225', linkUrl: 'https://www.twitch.tv/monstercat', isLive: true },
    { id: 4, name: 'Interviews & Talks', logoUrl: 'https://picsum.photos/seed/logo4/400/225', linkUrl: "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4", isLive: false },
];

let MOCK_AFFILIATES: Affiliate[] = [
    { id: 1, name: 'Amazon Prime', logoUrl: 'https://picsum.photos/seed/sponsor1/200/100?grayscale&invert', linkUrl: 'https://www.amazon.com/prime' },
    { id: 2, name: 'Prime Video', logoUrl: 'https://picsum.photos/seed/sponsor2/200/100?grayscale&invert', linkUrl: 'https://www.primevideo.com/' },
    { id: 3, name: 'Amazon Music', logoUrl: 'https://picsum.photos/seed/sponsor3/200/100?grayscale&invert', linkUrl: 'https://music.amazon.com/' },
];

let MOCK_MERCH: MerchItem[] = [
    { id: 1, name: 'Camiseta Oficial PlaceFest 26', imageUrl: 'https://picsum.photos/seed/merch1/400/400', linkUrl: 'https://www.amazon.com/s?k=festival+t-shirt', price: 25.99 },
    { id: 2, name: 'Gorra PlaceFest 26', imageUrl: 'https://picsum.photos/seed/merch2/400/400', linkUrl: 'https://www.amazon.com/s?k=music+festival+cap', price: 19.99 },
    { id: 3, name: 'Sudadera con Capucha PlaceFest 26', imageUrl: 'https://picsum.photos/seed/merch3/400/400', linkUrl: 'https://www.amazon.com/s?k=music+festival+hoodie', price: 45.00 },
];

let CONTEST_STATE = {
  isVotingOpen: true,
  isSubmissionsOpen: true,
};

// --- API SIMULATION ---
const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- Combined Data Fetching ---
export const getInitialData = async () => {
    await wait(500); // Simulate network delay
    return {
        songs: MOCK_SONGS,
        castingStages: MOCK_CASTING_STAGES,
        programs: MOCK_PROGRAMS,
        affiliates: MOCK_AFFILIATES,
        merchItems: MOCK_MERCH,
        news: MOCK_NEWS,
        contestState: CONTEST_STATE
    };
};

// --- SONGS API ---
export const addSong = async (
    newSongData: Omit<Song, 'id' | 'status' | 'publicScore' | 'publicVoteCount' | 'submittedBy' | 'castingCode' | 'castingStageId' | 'juryScores'>,
    currentUser: User
): Promise<Song> => {
    await wait(300);
    const newId = MOCK_SONGS.length > 0 ? Math.max(...MOCK_SONGS.map(s => s.id)) + 1 : 1;
    const newSong: Song = {
      ...newSongData,
      id: newId,
      status: SongStatus.PENDING,
      publicScore: 0,
      publicVoteCount: 0,
      submittedBy: currentUser.sub,
      castingCode: `26${String(newId).padStart(3, '0')}`,
      castingStageId: MOCK_CASTING_STAGES[0]?.id || null,
      juryScores: [],
    };
    MOCK_SONGS = [newSong, ...MOCK_SONGS];
    return newSong;
};

export const submitPublicVote = async (songId: number, rating: number): Promise<Song> => {
    await wait(200);
    let updatedSong: Song | undefined;
    MOCK_SONGS = MOCK_SONGS.map(s => {
      if (s.id === songId) {
        const newVoteCount = s.publicVoteCount + 1;
        const newScore = ((s.publicScore * s.publicVoteCount) + rating) / newVoteCount;
        updatedSong = { ...s, publicScore: newScore, publicVoteCount: newVoteCount };
        return updatedSong;
      }
      return s;
    });
    if (!updatedSong) throw new Error("Song not found");
    return updatedSong;
};

export const submitJuryScore = async (songId: number, score: number, juryId: string): Promise<Song> => {
    await wait(200);
    let updatedSong: Song | undefined;
    MOCK_SONGS = MOCK_SONGS.map(s => {
      if (s.id === songId) {
        const newScores = s.juryScores.filter(js => js.juryId !== juryId);
        newScores.push({ juryId, score });
        const avgScore = newScores.reduce((acc, curr) => acc + curr.score, 0) / newScores.length;
        const newStatus = avgScore >= 5 && s.status === SongStatus.PENDING ? SongStatus.APPROVED : s.status;
        updatedSong = { ...s, juryScores: newScores, status: newStatus };
        return updatedSong;
      }
      return s;
    });
    if (!updatedSong) throw new Error("Song not found");
    return updatedSong;
};

export const updateSongStatus = async (songId: number, status: SongStatus): Promise<Song> => {
    await wait(100);
    let updatedSong: Song | undefined;
    MOCK_SONGS = MOCK_SONGS.map(s => {
        if (s.id === songId) {
            updatedSong = { ...s, status };
            return updatedSong;
        }
        return s;
    });
    if (!updatedSong) throw new Error("Song not found");
    return updatedSong;
};

export const updateSongCasting = async (songId: number, castingStageId: number | null): Promise<Song> => {
    await wait(100);
     let updatedSong: Song | undefined;
    MOCK_SONGS = MOCK_SONGS.map(s => {
        if (s.id === songId) {
            updatedSong = { ...s, castingStageId };
            return updatedSong;
        }
        return s;
    });
    if (!updatedSong) throw new Error("Song not found");
    return updatedSong;
};

// --- CONTEST API ---
export const updateContestState = async (updates: Partial<typeof CONTEST_STATE>): Promise<typeof CONTEST_STATE> => {
    await wait(100);
    CONTEST_STATE = { ...CONTEST_STATE, ...updates };
    return CONTEST_STATE;
};

const genericAdd = async <T extends {id: number}>(itemData: Omit<T, 'id'>, collection: T[]): Promise<T> => {
    await wait(200);
    const newItem = { ...itemData, id: Date.now() } as T;
    collection.push(newItem);
    return newItem;
}
const genericUpdate = async <T extends {id: number}>(updatedItem: T, collection: T[]): Promise<T> => {
    await wait(200);
    const index = collection.findIndex(item => item.id === updatedItem.id);
    if (index === -1) throw new Error("Item not found");
    collection[index] = updatedItem;
    return updatedItem;
}
const genericDelete = async (id: number, collection: any[]): Promise<{id: number}> => {
    await wait(200);
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) throw new Error("Item not found");
    collection.splice(index, 1);
    return { id };
}

// Casting Stages
export const addCastingStage = (data: Omit<CastingStage, 'id'>) => genericAdd(data, MOCK_CASTING_STAGES);
export const updateCastingStage = (data: CastingStage) => genericUpdate(data, MOCK_CASTING_STAGES);
export const deleteCastingStage = (id: number) => {
    MOCK_SONGS = MOCK_SONGS.map(song => song.castingStageId === id ? {...song, castingStageId: null} : song);
    return genericDelete(id, MOCK_CASTING_STAGES);
}

// Programs
export const addProgram = (data: Omit<ProgramLogo, 'id'>) => genericAdd(data, MOCK_PROGRAMS);
export const updateProgram = (data: ProgramLogo) => genericUpdate(data, MOCK_PROGRAMS);
export const deleteProgram = (id: number) => genericDelete(id, MOCK_PROGRAMS);

// Affiliates
export const addAffiliate = (data: Omit<Affiliate, 'id'>) => genericAdd(data, MOCK_AFFILIATES);
export const updateAffiliate = (data: Affiliate) => genericUpdate(data, MOCK_AFFILIATES);
export const deleteAffiliate = (id: number) => genericDelete(id, MOCK_AFFILIATES);

// Merch
export const addMerch = (data: Omit<MerchItem, 'id'>) => genericAdd(data, MOCK_MERCH);
export const updateMerch = (data: MerchItem) => genericUpdate(data, MOCK_MERCH);
export const deleteMerch = (id: number) => genericDelete(id, MOCK_MERCH);