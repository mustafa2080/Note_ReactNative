import { create } from 'zustand';
import { Note, AppSettings, ViewMode, SortOption, FilterOptions, DashboardStats } from '../types';
import {
  dbGetAllNotes, dbInsertNote, dbUpdateNote, dbDeleteNote,
  dbSearchNotes, dbUpdateNoteOrder, dbGetAllSettings, dbSetSetting
} from '../database';
import { generateId } from '../utils';

interface NotesState {
  notes: Note[];
  isLoading: boolean;
  searchQuery: string;
  viewMode: ViewMode;
  sortOption: SortOption;
  filterOptions: FilterOptions;
  selectedNoteIds: string[];
  settings: AppSettings;
  isInitialized: boolean;

<<<<<<< HEAD
=======
  // Actions
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  initialize: () => Promise<void>;
  loadNotes: () => Promise<void>;
  createNote: (data: Partial<Note>) => Promise<Note>;
  updateNote: (id: string, data: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  deleteNotes: (ids: string[]) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  toggleArchive: (id: string) => Promise<void>;
<<<<<<< HEAD
  toggleFavorite: (id: string) => Promise<void>;
  toggleLock: (id: string) => Promise<void>;
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  searchNotes: (query: string) => Promise<void>;
  setViewMode: (mode: ViewMode) => void;
  setSortOption: (sort: SortOption) => void;
  setFilterOptions: (filter: Partial<FilterOptions>) => void;
  clearFilters: () => void;
  toggleSelectNote: (id: string) => void;
  clearSelection: () => void;
  selectAll: () => void;
  reorderNotes: (fromIndex: number, toIndex: number) => Promise<void>;
  updateSettings: (settings: Partial<AppSettings>) => Promise<void>;
  getDashboardStats: () => DashboardStats;
  getNotesByDate: (date: string) => Note[];
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  language: 'en',
  accentColor: '#5B67F1',
  biometricEnabled: false,
  dailyReminderEnabled: false,
  dailyReminderTime: '09:00',
};

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],
  isLoading: false,
  searchQuery: '',
  viewMode: 'list',
  sortOption: 'updatedAt',
  filterOptions: { tags: [] },
  selectedNoteIds: [],
  settings: DEFAULT_SETTINGS,
  isInitialized: false,

  initialize: async () => {
    const settingsMap = await dbGetAllSettings();
    const settings: AppSettings = {
      theme: (settingsMap['theme'] as AppSettings['theme']) ?? DEFAULT_SETTINGS.theme,
      language: (settingsMap['language'] as AppSettings['language']) ?? DEFAULT_SETTINGS.language,
      accentColor: settingsMap['accentColor'] ?? DEFAULT_SETTINGS.accentColor,
      biometricEnabled: settingsMap['biometricEnabled'] === 'true',
      dailyReminderEnabled: settingsMap['dailyReminderEnabled'] === 'true',
      dailyReminderTime: settingsMap['dailyReminderTime'] ?? DEFAULT_SETTINGS.dailyReminderTime,
    };
    const viewMode = (settingsMap['viewMode'] as ViewMode) ?? 'list';
    const sortOption = (settingsMap['sortOption'] as SortOption) ?? 'updatedAt';

    set({ settings, viewMode, sortOption });
    await get().loadNotes();
    set({ isInitialized: true });
  },

  loadNotes: async () => {
    set({ isLoading: true });
    try {
      const notes = await dbGetAllNotes();
      set({ notes, searchQuery: '' });
    } finally {
      set({ isLoading: false });
    }
  },

  createNote: async (data: Partial<Note>) => {
    const now = new Date().toISOString();
    const existingNotes = get().notes;
    const maxOrder = existingNotes.length > 0
      ? Math.max(...existingNotes.map(n => n.orderIndex))
      : -1;

    const note: Note = {
      id: generateId(),
      title: '',
      content: '',
      tags: [],
      isPinned: false,
      isArchived: false,
<<<<<<< HEAD
      isFavorite: false,
      isLocked: false,
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
      orderIndex: maxOrder + 1,
      checklistItems: [],
      createdAt: now,
      updatedAt: now,
      ...data,
    };

    await dbInsertNote(note);
    set(state => ({ notes: [note, ...state.notes] }));
    return note;
  },

  updateNote: async (id: string, data: Partial<Note>) => {
    const note = get().notes.find(n => n.id === id);
    if (!note) return;

    const updated: Note = { ...note, ...data, updatedAt: new Date().toISOString() };
    await dbUpdateNote(updated);
    set(state => ({
      notes: state.notes.map(n => n.id === id ? updated : n),
    }));
  },

  deleteNote: async (id: string) => {
    await dbDeleteNote(id);
    set(state => ({
      notes: state.notes.filter(n => n.id !== id),
      selectedNoteIds: state.selectedNoteIds.filter(sid => sid !== id),
    }));
  },

  deleteNotes: async (ids: string[]) => {
    for (const id of ids) {
      await dbDeleteNote(id);
    }
    set(state => ({
      notes: state.notes.filter(n => !ids.includes(n.id)),
      selectedNoteIds: [],
    }));
  },

  togglePin: async (id: string) => {
    const note = get().notes.find(n => n.id === id);
    if (!note) return;
    await get().updateNote(id, { isPinned: !note.isPinned });
  },

  toggleArchive: async (id: string) => {
    const note = get().notes.find(n => n.id === id);
    if (!note) return;
    await get().updateNote(id, { isArchived: !note.isArchived });
  },

<<<<<<< HEAD
  toggleFavorite: async (id: string) => {
    const note = get().notes.find(n => n.id === id);
    if (!note) return;
    await get().updateNote(id, { isFavorite: !note.isFavorite });
  },

  toggleLock: async (id: string) => {
    const note = get().notes.find(n => n.id === id);
    if (!note) return;
    await get().updateNote(id, { isLocked: !note.isLocked });
  },

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  searchNotes: async (query: string) => {
    set({ searchQuery: query });
    if (!query.trim()) {
      await get().loadNotes();
      return;
    }
    set({ isLoading: true });
    try {
      const notes = await dbSearchNotes(query);
      set({ notes });
    } finally {
      set({ isLoading: false });
    }
  },

  setViewMode: (mode: ViewMode) => {
    set({ viewMode: mode });
    dbSetSetting('viewMode', mode);
  },

  setSortOption: (sort: SortOption) => {
    set({ sortOption: sort });
    dbSetSetting('sortOption', sort);
  },

  setFilterOptions: (filter: Partial<FilterOptions>) => {
    set(state => ({ filterOptions: { ...state.filterOptions, ...filter } }));
  },

  clearFilters: () => {
    set({ filterOptions: { tags: [] } });
  },

  toggleSelectNote: (id: string) => {
    set(state => ({
      selectedNoteIds: state.selectedNoteIds.includes(id)
        ? state.selectedNoteIds.filter(sid => sid !== id)
        : [...state.selectedNoteIds, id],
    }));
  },

  clearSelection: () => set({ selectedNoteIds: [] }),

  selectAll: () => {
    set(state => ({ selectedNoteIds: state.notes.map(n => n.id) }));
  },

  reorderNotes: async (fromIndex: number, toIndex: number) => {
    const notes = [...get().notes];
    const [moved] = notes.splice(fromIndex, 1);
    notes.splice(toIndex, 0, moved);

    const updated = notes.map((n, i) => ({ ...n, orderIndex: i }));
    set({ notes: updated });

    await dbUpdateNoteOrder(updated.map(n => ({ id: n.id, orderIndex: n.orderIndex })));
  },

  updateSettings: async (newSettings: Partial<AppSettings>) => {
    const merged = { ...get().settings, ...newSettings };
    set({ settings: merged });

    for (const [key, value] of Object.entries(newSettings)) {
      await dbSetSetting(key, String(value));
    }
  },

  getDashboardStats: (): DashboardStats => {
    const notes = get().notes;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

    const byTag: Record<string, number> = {};
    notes.forEach(note => {
      note.tags.forEach(tag => {
        byTag[tag] = (byTag[tag] ?? 0) + 1;
      });
    });

    return {
      total: notes.length,
      archived: notes.filter(n => n.isArchived).length,
      pinned: notes.filter(n => n.isPinned).length,
      thisMonth: notes.filter(n => n.createdAt >= startOfMonth).length,
      byTag,
    };
  },

  getNotesByDate: (date: string): Note[] => {
    return get().notes.filter(n => n.createdAt.startsWith(date));
  },
}));
