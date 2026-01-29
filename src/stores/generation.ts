import { create } from 'zustand';
import { GenerationState, GenerationPhase, GeneratedOutline } from '@/types';

interface GenerationStore extends GenerationState {
  // Actions
  startGeneration: () => void;
  setPhase: (phase: GenerationPhase) => void;
  setProgress: (progress: number) => void;
  appendContent: (content: string) => void;
  setOutline: (outline: GeneratedOutline) => void;
  addSection: (section: string) => void;
  setError: (error: string) => void;
  reset: () => void;
}

const initialState: GenerationState = {
  status: 'idle',
  phase: null,
  progress: 0,
  streamingContent: '',
  outline: null,
  sections: [],
  error: null,
};

export const useGenerationStore = create<GenerationStore>((set) => ({
  ...initialState,
  
  startGeneration: () => set({
    status: 'generating',
    phase: 'outline',
    progress: 0,
    streamingContent: '',
    outline: null,
    sections: [],
    error: null,
  }),
  
  setPhase: (phase) => set({ phase }),
  
  setProgress: (progress) => set({ progress }),
  
  appendContent: (content) => set((state) => ({
    streamingContent: state.streamingContent + content,
  })),
  
  setOutline: (outline) => set({
    outline,
    phase: 'expansion',
    streamingContent: '',
  }),
  
  addSection: (section) => set((state) => ({
    sections: [...state.sections, section],
    streamingContent: '',
  })),
  
  setError: (error) => set({
    status: 'error',
    error,
  }),
  
  reset: () => set(initialState),
}));
