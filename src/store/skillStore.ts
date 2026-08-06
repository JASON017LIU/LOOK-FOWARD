import { create } from 'zustand';

export interface Skill {
  id: string;
  name: string;
  slug: string;
  description: string;
  basicInfo: string;
  emotionProfile: string;
  memoryFragments: string;
  languageDNA: string;
  createdAt: string;
  updatedAt: string;
  profession?: string;
  personality?: string;
  birthDate?: string;
  deathDate?: string;
  relationship?: string;
  avatar?: string;
}

export interface CreateSkillData {
  name: string;
  basicInfo: string;
  emotionProfile: string;
  chatRecords?: string;
  letters?: string;
  photos?: string;
  memories?: string;
  profession?: string;
  personality?: string;
  birthDate?: string;
  deathDate?: string;
  relationship?: string;
}

interface SkillStore {
  skills: Skill[];
  currentSkill: Skill | null;
  isLoading: boolean;
  error: string | null;
  
  fetchSkills: () => Promise<void>;
  fetchSkillById: (id: string) => Promise<void>;
  createSkill: (data: CreateSkillData) => Promise<Skill>;
  updateSkill: (id: string, data: Partial<Skill> & Record<string, unknown>) => Promise<void>;
  deleteSkill: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useSkillStore = create<SkillStore>((set) => ({
  skills: [],
  currentSkill: null,
  isLoading: false,
  error: null,

  fetchSkills: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/skills');
      if (!response.ok) throw new Error('Failed to fetch skills');
      const data = await response.json();
      set({ skills: data, isLoading: false });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Unknown error', isLoading: false });
    }
  },

  fetchSkillById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`/api/skills/${id}`);
      if (!response.ok) throw new Error('Failed to fetch skill');
      const data = await response.json();
      set({ currentSkill: data, isLoading: false });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Unknown error', isLoading: false });
    }
  },

  createSkill: async (data: CreateSkillData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to create skill');
      const result = await response.json();
      
      set((state) => ({
        skills: [...state.skills, result],
        isLoading: false,
      }));
      return result;
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Unknown error', isLoading: false });
      throw err;
    }
  },

  updateSkill: async (id: string, data: Partial<Skill> & Record<string, unknown>) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`/api/skills/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to update skill');
      const result = await response.json();
      
      set((state) => ({
        skills: state.skills.map((s) => (s.id === id ? result : s)),
        currentSkill: state.currentSkill?.id === id ? result : state.currentSkill,
        isLoading: false,
      }));
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Unknown error', isLoading: false });
      throw err;
    }
  },

  deleteSkill: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`/api/skills/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete skill');
      
      set((state) => ({
        skills: state.skills.filter((s) => s.id !== id),
        currentSkill: state.currentSkill?.id === id ? null : state.currentSkill,
        isLoading: false,
      }));
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Unknown error', isLoading: false });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));
