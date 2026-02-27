import { create } from 'zustand';
import { Note, AppSettings, User, ViewMode, NoteFilter } from '../types';
import { COLORS } from '../theme';

interface AppState {
  // Notes
  notes: Note[];
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  // UI
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  filter: NoteFilter;
  setFilter: (filter: Partial<NoteFilter>) => void;
  selectedNotes: string[];
  toggleSelectNote: (id: string) => void;
  clearSelection: () => void;

  // Settings
  settings: AppSettings;
  updateSettings: (updates: Partial<AppSettings>) => void;

  // Auth
  user: User | null;
  setUser: (user: User | null) => void;

  // Loading
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  notes: [],
  setNotes: (notes) => set({ notes }),
  addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
  updateNote: (id, updates) =>
    set((state) => ({
      notes: state.notes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    })),
  deleteNote: (id) =>
    set((state) => ({ notes: state.notes.filter((n) => n.id !== id) })),

  viewMode: 'grid',
  setViewMode: (viewMode) => set({ viewMode }),

  filter: {
    search: '',
    sortBy: 'updatedAt',
    filterBy: 'all',
  },
  setFilter: (filter) =>
    set((state) => ({ filter: { ...state.filter, ...filter } })),

  selectedNotes: [],
  toggleSelectNote: (id) =>
    set((state) => ({
      selectedNotes: state.selectedNotes.includes(id)
        ? state.selectedNotes.filter((n) => n !== id)
        : [...state.selectedNotes, id],
    })),
  clearSelection: () => set({ selectedNotes: [] }),

  settings: {
    theme: 'system',
    language: 'en',
    accentColor: COLORS.primary,
    biometricEnabled: false,
    dailyReminderEnabled: false,
  },
  updateSettings: (updates) =>
    set((state) => ({ settings: { ...state.settings, ...updates } })),

  user: null,
  setUser: (user) => set({ user }),

  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),
}));
