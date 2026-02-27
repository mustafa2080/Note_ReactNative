/**
 * Web fallback for database — uses AsyncStorage instead of SQLite
 * because expo-sqlite depends on WebAssembly (.wasm) which isn't
 * bundled in the Metro web build.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note, AppSettings } from '../types';

const NOTES_KEY = 'memomaster_notes';
const SETTINGS_KEY = 'memomaster_settings';

// ─── helpers ──────────────────────────────────────────────────────────────────

const readNotes = async (): Promise<Note[]> => {
  try {
    const raw = await AsyncStorage.getItem(NOTES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeNotes = async (notes: Note[]): Promise<void> => {
  await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

const readSettings = async (): Promise<Record<string, string>> => {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const writeSettings = async (settings: Record<string, string>): Promise<void> => {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

// ─── Notes ────────────────────────────────────────────────────────────────────

export const dbGetAllNotes = async (): Promise<Note[]> => {
  const notes = await readNotes();
  return notes.sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt);
  });
};

export const dbGetNoteById = async (id: string): Promise<Note | null> => {
  const notes = await readNotes();
  return notes.find(n => n.id === id) ?? null;
};

export const dbInsertNote = async (note: Note): Promise<void> => {
  const notes = await readNotes();
  notes.push(note);
  await writeNotes(notes);
};

export const dbUpdateNote = async (note: Note): Promise<void> => {
  const notes = await readNotes();
  const idx = notes.findIndex(n => n.id === note.id);
  if (idx !== -1) notes[idx] = note;
  await writeNotes(notes);
};

export const dbDeleteNote = async (id: string): Promise<void> => {
  const notes = await readNotes();
  await writeNotes(notes.filter(n => n.id !== id));
};

export const dbSearchNotes = async (query: string): Promise<Note[]> => {
  const notes = await readNotes();
  const q = query.toLowerCase();
  return notes.filter(n =>
    !n.isArchived && (
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.tags.some(t => t.toLowerCase().includes(q))
    )
  );
};

export const dbUpdateNoteOrder = async (updates: { id: string; orderIndex: number }[]): Promise<void> => {
  const notes = await readNotes();
  for (const u of updates) {
    const note = notes.find(n => n.id === u.id);
    if (note) note.orderIndex = u.orderIndex;
  }
  await writeNotes(notes);
};

// ─── Settings ─────────────────────────────────────────────────────────────────

export const dbGetSetting = async (key: string): Promise<string | null> => {
  const settings = await readSettings();
  return settings[key] ?? null;
};

export const dbSetSetting = async (key: string, value: string): Promise<void> => {
  const settings = await readSettings();
  settings[key] = value;
  await writeSettings(settings);
};

export const dbGetAllSettings = async (): Promise<Record<string, string>> => {
  return readSettings();
};

// stub to match native API shape
export const getDatabase = async () => null;
