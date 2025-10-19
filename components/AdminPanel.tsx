import React, { useState } from 'react';
import { Song, SongStatus, ProgramLogo, CastingStage, Affiliate, MerchItem } from '../types';

interface AdminPanelProps {
  songs: Song[];
  castingStages: CastingStage[];
  programs: ProgramLogo[];
  affiliates: Affiliate[];
  merchItems: MerchItem[];
  isVotingOpen: boolean;
  isSubmissionsOpen: boolean;
  onUpdateSongStatus: (songId: number, status: SongStatus) => void;
  onUpdateSongCasting: (songId: number, castingStageId: number | null) => void;
  onToggleSubmissions: (isOpen: boolean) => void;
  onSetVotingStatus: (isOpen: boolean) => void;
  onAddCastingStage: (name: string) => void;
  onUpdateCastingStage: (id: number, name: string) => void;
  onDeleteCastingStage: (id: number) => void;
  onAddProgram: (program: Omit<ProgramLogo, 'id'>) => void;
  onUpdateProgram: (program: ProgramLogo) => void;
  onDeleteProgram: (id: number) => void;
  onAddAffiliate: (affiliate: Omit<Affiliate, 'id'>) => void;
  onUpdateAffiliate: (affiliate: Affiliate) => void;
  onDeleteAffiliate: (id: number) => void;
  onAddMerch: (merch: Omit<MerchItem, 'id'>) => void;
  onUpdateMerch: (merch: MerchItem) => void;
  onDeleteMerch: (id: number) => void;
}

const getAverageScore = (song: Song) => {
    if (song.juryScores.length === 0) return 'N/A';
    const total = song.juryScores.reduce((acc, s) => acc + s.score, 0);
    return (total / song.juryScores.length).toFixed(1);
};

export const AdminPanel: React.FC<AdminPanelProps> = (props) => {
  const [activeTab, setActiveTab] = useState('contest');
  
  const TABS: {[key: string]: string} = {
      contest: 'Concurso',
      songs: 'Canciones',
      castings: 'Fases de Casting',
      programs: 'Programas',
      sponsors: 'Afiliados',
      merch: 'Merch',
  }

  const renderContent = () => {
      switch(activeTab) {
          case 'contest': return <ContestTab {...props} />;
          case 'songs': return <SongsTab {...props} />;
          case 'castings': return <CastingsTab {...props} />;
          case 'programs': return <ProgramsTab {...props} />;
          case 'sponsors': return <AffiliatesTab {...props} />;
          case 'merch': return <MerchTab {...props} />;
          default: return null;
      }
  }

  return (
    <div className="fade-in">
      <h2 className="text-5xl font-display text-center mb-10 text-white tracking-wider">
        Panel de <span className="text-red-radish">Administración</span>
      </h2>
      <div className="max-w-7xl mx-auto bg-galaxea rounded-lg shadow-2xl border border-genie">
        <div className="border-b border-genie flex flex-wrap">
          {Object.entries(TABS).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`py-4 px-6 font-semibold text-sm transition-colors ${
                activeTab === key
                  ? 'text-white border-b-2 border-red-radish bg-black/20'
                  : 'text-gray-400 hover:bg-black/20 hover:text-white'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        <div className="p-6">{renderContent()}</div>
      </div>
    </div>
  );
};

// --- TABS ---

const ContestTab: React.FC<AdminPanelProps> = ({ isSubmissionsOpen, onToggleSubmissions, isVotingOpen, onSetVotingStatus, songs }) => {
    const finalistSongs = songs.filter(s => s.status === SongStatus.FINALIST).sort((a,b) => b.publicScore - a.publicScore);
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                 <h3 className="text-2xl font-bold text-white mb-4">Estado del Concurso</h3>
                <div className="bg-infinite-night p-4 rounded-lg mb-4 flex justify-between items-center">
                    <div>
                        <p className="font-semibold text-gray-300">Envío de Canciones</p>
                        <p className={`font-bold text-sm ${isSubmissionsOpen ? 'text-green-400' : 'text-red-400'}`}>{isSubmissionsOpen ? 'Abierto' : 'Cerrado'}</p>
                    </div>
                    <button onClick={() => onToggleSubmissions(!isSubmissionsOpen)} className={`font-bold py-2 px-5 rounded-lg transition-colors ${isSubmissionsOpen ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white`}>
                        {isSubmissionsOpen ? 'Cerrar' : 'Abrir'}
                    </button>
                </div>
                <div className="bg-infinite-night p-4 rounded-lg flex justify-between items-center">
                    <div>
                        <p className="font-semibold text-gray-300">Votación Final</p>
                         <p className={`font-bold text-sm ${isVotingOpen ? 'text-green-400' : 'text-red-400'}`}>{isVotingOpen ? 'Abierta' : 'Cerrada'}</p>
                    </div>
                    <button onClick={() => onSetVotingStatus(!isVotingOpen)} className={`font-bold py-2 px-5 rounded-lg transition-colors ${isVotingOpen ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white`}>
                        {isVotingOpen ? 'Cerrar' : 'Abrir'}
                    </button>
                </div>
            </div>
            <div>
                 <h3 className="text-2xl font-bold text-white mb-4">Resultados Votación (En Vivo)</h3>
                 <div className="bg-infinite-night p-4 rounded-lg space-y-3 max-h-96 overflow-y-auto">
                    {finalistSongs.length > 0 ? finalistSongs.map((song, index) => (
                        <div key={song.id} className="flex justify-between items-center p-2 rounded hover:bg-genie">
                            <p className="text-white"><span className="font-bold text-gray-400 mr-3">{index + 1}.</span>{song.title}</p>
                            <div className="text-right">
                                <p className="font-bold text-yellow-400">{song.publicScore.toFixed(2)} &#9733;</p>
                                <p className="text-xs text-gray-500">{song.publicVoteCount} votos</p>
                            </div>
                        </div>
                    )) : <p className="text-gray-400 text-center py-4">No hay finalistas aún.</p>}
                 </div>
            </div>
        </div>
    );
};

const SongsTab: React.FC<AdminPanelProps> = ({ songs, onUpdateSongStatus, castingStages, onUpdateSongCasting }) => {
    return (
        <div>
            <h3 className="text-2xl font-bold text-white mb-4">Gestión de Canciones</h3>
            <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
                {songs.map(song => (
                    <div key={song.id} className="bg-infinite-night p-3 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-grow">
                            <img src={song.imageUrl} alt={song.title} className="w-12 h-12 object-cover rounded-md flex-shrink-0" />
                            <div>
                                <h4 className="font-bold text-white">{song.title} - <span className="text-gray-400 text-sm">{song.artist}</span></h4>
                                <p className="text-xs text-gray-500">
                                    Jurado: <span className="font-bold text-yellow-400">{getAverageScore(song)}</span> / Público: <span className="font-bold text-yellow-400">{song.publicScore.toFixed(1)}</span> ({song.publicVoteCount} votos)
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 self-start md:self-center">
                             <select
                                value={song.status}
                                onChange={(e) => onUpdateSongStatus(song.id, e.target.value as SongStatus)}
                                className="bg-genie border border-gray-600 rounded-md py-1 px-2 text-white text-sm focus:ring-2 focus:ring-red-radish focus:outline-none"
                            >
                                {Object.values(SongStatus).map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                             <select
                                value={song.castingStageId || ''}
                                onChange={(e) => onUpdateSongCasting(song.id, e.target.value ? Number(e.target.value) : null)}
                                className="bg-genie border border-gray-600 rounded-md py-1 px-2 text-white text-sm focus:ring-2 focus:ring-red-radish focus:outline-none"
                            >
                                <option value="">Sin Fase</option>
                                {castingStages.map(stage => (
                                    <option key={stage.id} value={stage.id}>{stage.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CastingsTab: React.FC<AdminPanelProps> = ({ castingStages, onAddCastingStage, onUpdateCastingStage, onDeleteCastingStage }) => {
    const [newStageName, setNewStageName] = useState('');
    const [editingStage, setEditingStage] = useState<CastingStage | null>(null);

    const handleAdd = () => {
        if (newStageName.trim()) {
            onAddCastingStage(newStageName.trim());
            setNewStageName('');
        }
    };

    const handleUpdate = () => {
        if (editingStage && editingStage.name.trim()) {
            onUpdateCastingStage(editingStage.id, editingStage.name.trim());
            setEditingStage(null);
        }
    };
    
    return (
        <div>
            <h3 className="text-2xl font-bold text-white mb-4">Gestionar Fases de Casting</h3>
            <div className="bg-infinite-night p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-gray-300 mb-2">Añadir Nueva Fase</h4>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={newStageName}
                        onChange={(e) => setNewStageName(e.target.value)}
                        placeholder="Nombre de la fase"
                        className="flex-grow bg-genie border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-red-radish focus:outline-none"
                    />
                    <button onClick={handleAdd} className="bg-red-radish text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">Añadir</button>
                </div>
            </div>
            <div className="space-y-2">
                {castingStages.map(stage => (
                    <div key={stage.id} className="bg-infinite-night p-3 rounded-lg flex items-center justify-between">
                        {editingStage?.id === stage.id ? (
                            <input
                                type="text"
                                value={editingStage.name}
                                onChange={(e) => setEditingStage({...editingStage, name: e.target.value})}
                                className="flex-grow bg-genie border border-gray-600 rounded-md py-1 px-2 text-white"
                            />
                        ) : (
                            <p className="text-white">{stage.name}</p>
                        )}
                        <div className="flex gap-2">
                            {editingStage?.id === stage.id ? (
                                <>
                                    <button onClick={handleUpdate} className="bg-green-600 text-white font-semibold py-1 px-3 rounded-md text-sm hover:bg-green-700">Guardar</button>
                                    <button onClick={() => setEditingStage(null)} className="bg-gray-600 text-white font-semibold py-1 px-3 rounded-md text-sm hover:bg-gray-700">Cancelar</button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => setEditingStage(stage)} className="bg-blue-bobbin text-white font-semibold py-1 px-3 rounded-md text-sm hover:bg-thalassophile">Editar</button>
                                    <button onClick={() => onDeleteCastingStage(stage.id)} className="bg-red-radish text-white font-semibold py-1 px-3 rounded-md text-sm hover:bg-red-700">Eliminar</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CrudForm = <T extends {id: number}>({
    items,
    fields,
    title,
    onAdd,
    onUpdate,
    onDelete
}: {
    items: T[],
    fields: { name: keyof Omit<T, 'id'>, label: string, type: string, placeholder: string, isToggle?: boolean }[],
    title: string,
    onAdd: (item: Omit<T, 'id'>) => void,
    onUpdate: (item: T) => void,
    onDelete: (id: number) => void
}) => {
    const [editingItem, setEditingItem] = useState<T | Partial<T> | null>(null);

    const handleSave = () => {
        if (!editingItem) return;
        if ('id' in editingItem) {
            onUpdate(editingItem as T);
        } else {
            onAdd(editingItem as Omit<T, 'id'>);
        }
        setEditingItem(null);
    };
    
    const isFormValid = editingItem && fields.every(field => field.isToggle || (editingItem[field.name as keyof typeof editingItem] as string)?.toString().trim() !== '');

    const renderItemRow = (item: T) => (
        <div key={item.id} className="bg-infinite-night p-3 rounded-lg flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 truncate">
                {(item as any).logoUrl && <img src={(item as any).logoUrl} alt="" className="w-10 h-10 object-contain rounded-md" />}
                {(item as any).imageUrl && <img src={(item as any).imageUrl} alt="" className="w-10 h-10 object-cover rounded-md" />}
                <p className="text-white truncate">{(item as any).name}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => setEditingItem(item)} className="bg-blue-bobbin text-white font-semibold py-1 px-3 rounded-md text-sm hover:bg-thalassophile">Editar</button>
                <button onClick={() => onDelete(item.id)} className="bg-red-radish text-white font-semibold py-1 px-3 rounded-md text-sm hover:bg-red-700">Eliminar</button>
            </div>
        </div>
    );
    
    const renderForm = () => (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-galaxea p-6 rounded-lg shadow-2xl w-full max-w-md border border-genie">
                <h4 className="text-xl font-bold text-white mb-4">{'id' in editingItem! ? 'Editar' : 'Añadir'} {title}</h4>
                <div className="space-y-4">
                    {fields.map(field => (
                        <div key={field.name as string}>
                            <label className="block text-sm font-medium text-gray-300 mb-1">{field.label}</label>
                            {field.isToggle ? (
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input type="checkbox" checked={!!editingItem![field.name as keyof typeof editingItem]} onChange={e => setEditingItem({...editingItem!, [field.name]: e.target.checked})} className="sr-only peer" />
                                  <div className="w-11 h-6 bg-genie peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-radish"></div>
                                </label>
                            ) : (
                                <input
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    value={(editingItem![field.name as keyof typeof editingItem] as any) || ''}
                                    onChange={e => setEditingItem({...editingItem!, [field.name]: field.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value})}
                                    className="w-full bg-infinite-night border border-genie rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-red-radish focus:outline-none"
                                />
                            )}
                        </div>
                    ))}
                </div>
                <div className="flex justify-end gap-2 mt-6">
                    <button onClick={() => setEditingItem(null)} className="bg-genie text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors">Cancelar</button>
                    <button onClick={handleSave} disabled={!isFormValid} className="bg-red-radish text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed">Guardar</button>
                </div>
            </div>
        </div>
    );

    return (
        <div>
            {editingItem && renderForm()}
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-white">Gestionar {title}</h3>
                <button onClick={() => setEditingItem({})} className="bg-red-radish text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">Añadir Nuevo</button>
            </div>
            <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-2">
                {items.length > 0 ? items.map(renderItemRow) : <p className="text-gray-400 text-center py-4">No hay elementos.</p>}
            </div>
        </div>
    );
};

const ProgramsTab: React.FC<AdminPanelProps> = ({ programs, onAddProgram, onUpdateProgram, onDeleteProgram }) => (
    <CrudForm<ProgramLogo>
        items={programs}
        title="Programas"
        onAdd={onAddProgram}
        onUpdate={onUpdateProgram}
        onDelete={onDeleteProgram}
        fields={[
            { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Main Stage Live' },
            { name: 'logoUrl', label: 'URL del Logo', type: 'url', placeholder: 'https://example.com/logo.png' },
            { name: 'linkUrl', label: 'URL del Video (Opcional)', type: 'url', placeholder: 'https://youtube.com/...' },
            { name: 'isLive', label: 'En Vivo', type: 'checkbox', placeholder: '', isToggle: true },
        ]}
    />
);

const AffiliatesTab: React.FC<AdminPanelProps> = ({ affiliates, onAddAffiliate, onUpdateAffiliate, onDeleteAffiliate }) => (
    <CrudForm<Affiliate>
        items={affiliates}
        title="Afiliados"
        onAdd={onAddAffiliate}
        onUpdate={onUpdateAffiliate}
        onDelete={onDeleteAffiliate}
        fields={[
            { name: 'name', label: 'Nombre', type: 'text', placeholder: 'Amazon Prime' },
            { name: 'logoUrl', label: 'URL del Logo', type: 'url', placeholder: 'https://example.com/logo.png' },
            { name: 'linkUrl', label: 'URL del Enlace', type: 'url', placeholder: 'https://amazon.com/prime' },
        ]}
    />
);

const MerchTab: React.FC<AdminPanelProps> = ({ merchItems, onAddMerch, onUpdateMerch, onDeleteMerch }) => (
     <CrudForm<MerchItem>
        items={merchItems}
        title="Merch"
        onAdd={onAddMerch}
        onUpdate={onUpdateMerch}
        onDelete={onDeleteMerch}
        fields={[
            { name: 'name', label: 'Nombre del Artículo', type: 'text', placeholder: 'Camiseta Oficial' },
            { name: 'imageUrl', label: 'URL de la Imagen', type: 'url', placeholder: 'https://example.com/image.png' },
            { name: 'linkUrl', label: 'URL de Compra', type: 'url', placeholder: 'https://amazon.com/...' },
            { name: 'price', label: 'Precio', type: 'number', placeholder: '25.99' },
        ]}
    />
);