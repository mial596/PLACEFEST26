import { useState } from 'react';
import { ProgramLogo, CastingStage, Affiliate, MerchItem } from '../types';
import * as api from '../services/api';

export const useContest = (
    initialData: {
        programs: ProgramLogo[];
        affiliates: Affiliate[];
        merchItems: MerchItem[];
        castingStages: CastingStage[];
        isVotingOpen: boolean;
        isSubmissionsOpen: boolean;
    },
    showToast: (message: string, type: 'success' | 'error') => void, 
) => {
  const [programs, setPrograms] = useState<ProgramLogo[]>(initialData.programs);
  const [affiliates, setAffiliates] = useState<Affiliate[]>(initialData.affiliates);
  const [merchItems, setMerchItems] = useState<MerchItem[]>(initialData.merchItems);
  const [castingStages, setCastingStages] = useState<CastingStage[]>(initialData.castingStages);
  const [isVotingOpen, setIsVotingOpen] = useState(initialData.isVotingOpen);
  const [isSubmissionsOpen, setIsSubmissionsOpen] = useState(initialData.isSubmissionsOpen);
  
  const setContestState = (state: { isVotingOpen: boolean, isSubmissionsOpen: boolean }) => {
      setIsVotingOpen(state.isVotingOpen);
      setIsSubmissionsOpen(state.isSubmissionsOpen);
  }
  
  const setAllCastingStages = (stages: CastingStage[]) => {
      setCastingStages(stages);
  }

  const handleAddCastingStage = async (name: string) => {
    const newStage = await api.addCastingStage({ name });
    setCastingStages(prev => [...prev, newStage]);
  };

  const handleUpdateCastingStage = async (id: number, name: string) => {
    const updatedStage = await api.updateCastingStage({ id, name });
    setCastingStages(stages => stages.map(s => s.id === id ? updatedStage : s));
  };

  const handleDeleteCastingStage = async (id: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta fase? Las canciones asignadas quedarán sin fase.')) {
        await api.deleteCastingStage(id);
        setCastingStages(stages => stages.filter(s => s.id !== id));
        // You'll need a way to refresh the songs list after this
    }
  };
  
  // FIX: Refactored makeCrudHandlers to use static keys for better TypeScript inference.
  const makeCrudHandlers = <T extends {id: number}>(
      state: T[],
      setState: React.Dispatch<React.SetStateAction<T[]>>,
      addFn: (data: Omit<T, 'id'>) => Promise<T>,
      updateFn: (data: T) => Promise<T>,
      deleteFn: (id: number) => Promise<{id: number}>,
      entityName: string
  ) => {
    const handleAdd = async (data: Omit<T, 'id'>) => {
        const newItem = await addFn(data);
        setState(s => [...s, newItem]);
        showToast(`${entityName} añadido`, 'success');
    };
    const handleUpdate = async (data: T) => {
        const updatedItem = await updateFn(data);
        setState(s => s.map(item => item.id === updatedItem.id ? updatedItem : item));
        showToast(`${entityName} actualizado`, 'success');
    };
    const handleDelete = async (id: number) => {
        if(window.confirm(`¿Estás seguro de que quieres eliminar este ${entityName.toLowerCase()}?`)) {
            await deleteFn(id);
            setState(s => s.filter(item => item.id !== id));
            showToast(`${entityName} eliminado`, 'error');
        }
    };
    return { handleAdd, handleUpdate, handleDelete };
  };

  const programHandlers = makeCrudHandlers(programs, setPrograms, api.addProgram, api.updateProgram, api.deleteProgram, 'Program');
  const affiliateHandlers = makeCrudHandlers(affiliates, setAffiliates, api.addAffiliate, api.updateAffiliate, api.deleteAffiliate, 'Affiliate');
  const merchHandlers = makeCrudHandlers(merchItems, setMerchItems, api.addMerch, api.updateMerch, api.deleteMerch, 'Merch');


  // FIX: Return object is now explicit, which solves type inference issues in consuming components.
  return {
    programs,
    setPrograms,
    affiliates,
    setAffiliates,
    merchItems,
    setMerchItems,
    castingStages,
    isVotingOpen,
    isSubmissionsOpen,
    setIsVotingOpen,
    setIsSubmissionsOpen,
    setContestState,
    setAllCastingStages,
    handleAddCastingStage,
    handleUpdateCastingStage,
    handleDeleteCastingStage,
    handleAddProgram: programHandlers.handleAdd,
    handleUpdateProgram: programHandlers.handleUpdate,
    handleDeleteProgram: programHandlers.handleDelete,
    handleAddAffiliate: affiliateHandlers.handleAdd,
    handleUpdateAffiliate: affiliateHandlers.handleUpdate,
    handleDeleteAffiliate: affiliateHandlers.handleDelete,
    handleAddMerch: merchHandlers.handleAdd,
    handleUpdateMerch: merchHandlers.handleUpdate,
    handleDeleteMerch: merchHandlers.handleDelete,
  };
};
