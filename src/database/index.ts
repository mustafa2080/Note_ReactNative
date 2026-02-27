import * as SQLite from 'expo-sqlite';
import { Note } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('memomaster.db');
    await initializeDatabase(db);
  }
  return db;
};

const initializeDatabase = async (database: SQLite.SQLiteDatabase): Promise<void> => {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS notes (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      summary TEXT,
      imageUri TEXT,
      audioUri TEXT,
      tags TEXT NOT NULL DEFAULT '[]',
      isPinned INTEGER NOT NULL DEFAULT 0,
      isArchived INTEGER NOT NULL DEFAULT 0,
      reminderDate TEXT,
      orderIndex INTEGER NOT NULL DEFAULT 0,
      checklistItems TEXT NOT NULL DEFAULT '[]',
      noteColor TEXT,
      mood TEXT,
      attachments TEXT NOT NULL DEFAULT '[]',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_notes_createdAt ON notes(createdAt);
    CREATE INDEX IF NOT EXISTS idx_notes_updatedAt ON notes(updatedAt);
    CREATE INDEX IF NOT EXISTS idx_notes_isPinned ON notes(isPinned);
    CREATE INDEX IF NOT EXISTS idx_notes_isArchived ON notes(isArchived);
    CREATE INDEX IF NOT EXISTS idx_notes_orderIndex ON notes(orderIndex);
  `);

  // Migrations for existing DBs
  try { await database.execAsync(`ALTER TABLE notes ADD COLUMN noteColor TEXT;`); } catch (_) { }
  try { await database.execAsync(`ALTER TABLE notes ADD COLUMN mood TEXT;`); } catch (_) { }
  try { await database.execAsync(`ALTER TABLE notes ADD COLUMN attachments TEXT NOT NULL DEFAULT '[]';`); } catch (_) { }
};

// ─── Notes ────────────────────────────────────────────────────────────────────

export const dbGetAllNotes = async (): Promise<Note[]> => {
  const database = await getDatabase();
  const result = await database.getAllAsync<any>('SELECT * FROM notes ORDER BY isPinned DESC, updatedAt DESC');

  return result.map(row => ({
    ...row,
    tags: JSON.parse(row.tags),
    checklistItems: JSON.parse(row.checklistItems),
    attachments: JSON.parse(row.attachments),
    isPinned: Boolean(row.isPinned),
    isArchived: Boolean(row.isArchived)
  }));
};

export const dbGetNoteById = async (id: string): Promise<Note | null> => {
  const database = await getDatabase();
  const row = await database.getFirstAsync<any>('SELECT * FROM notes WHERE id = ?', [id]);

  if (!row) return null;

  return {
    ...row,
    tags: JSON.parse(row.tags),
    checklistItems: JSON.parse(row.checklistItems),
    attachments: JSON.parse(row.attachments),
    isPinned: Boolean(row.isPinned),
    isArchived: Boolean(row.isArchived)
  };
};

export const dbInsertNote = async (note: Note): Promise<void> => {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO notes (id, title, content, summary, imageUri, audioUri, tags, isPinned, isArchived, reminderDate, orderIndex, checklistItems, noteColor, mood, attachments, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      note.id, note.title, note.content, note.summary ?? null, note.imageUri ?? null, note.audioUri ?? null,
      JSON.stringify(note.tags), note.isPinned ? 1 : 0, note.isArchived ? 1 : 0,
      note.reminderDate ?? null, note.orderIndex, JSON.stringify(note.checklistItems ?? []),
      note.noteColor ?? null, note.mood ?? null, JSON.stringify(note.attachments ?? []),
      note.createdAt, note.updatedAt
    ]
  );
};

export const dbUpdateNote = async (note: Note): Promise<void> => {
  const database = await getDatabase();
  await database.runAsync(
    `UPDATE notes SET 
      title = ?, content = ?, summary = ?, imageUri = ?, audioUri = ?, tags = ?, 
      isPinned = ?, isArchived = ?, reminderDate = ?, orderIndex = ?, checklistItems = ?, 
      noteColor = ?, mood = ?, attachments = ?, updatedAt = ?
     WHERE id = ?`,
    [
      note.title, note.content, note.summary ?? null, note.imageUri ?? null, note.audioUri ?? null,
      JSON.stringify(note.tags), note.isPinned ? 1 : 0, note.isArchived ? 1 : 0,
      note.reminderDate ?? null, note.orderIndex, JSON.stringify(note.checklistItems ?? []),
      note.noteColor ?? null, note.mood ?? null, JSON.stringify(note.attachments ?? []),
      note.updatedAt, note.id
    ]
  );
};

export const dbDeleteNote = async (id: string): Promise<void> => {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM notes WHERE id = ?', [id]);
};

export const dbSearchNotes = async (query: string): Promise<Note[]> => {
  const database = await getDatabase();
  const q = `%${query}%`;
  const result = await database.getAllAsync<any>(
    `SELECT * FROM notes 
     WHERE isArchived = 0 AND (title LIKE ? OR content LIKE ? OR tags LIKE ?)
     ORDER BY isPinned DESC, updatedAt DESC`,
    [q, q, q]
  );

  return result.map(row => ({
    ...row,
    tags: JSON.parse(row.tags),
    checklistItems: JSON.parse(row.checklistItems),
    attachments: JSON.parse(row.attachments),
    isPinned: Boolean(row.isPinned),
    isArchived: Boolean(row.isArchived)
  }));
};

export const dbUpdateNoteOrder = async (updates: { id: string; orderIndex: number }[]): Promise<void> => {
  const database = await getDatabase();

  // Use a transaction for multiple updates
  await database.withTransactionAsync(async () => {
    for (const u of updates) {
      await database.runAsync('UPDATE notes SET orderIndex = ? WHERE id = ?', [u.orderIndex, u.id]);
    }
  });
};

// ─── Settings ─────────────────────────────────────────────────────────────────

export const dbGetSetting = async (key: string): Promise<string | null> => {
  const database = await getDatabase();
  const row = await database.getFirstAsync<any>('SELECT value FROM settings WHERE key = ?', [key]);
  return row ? row.value : null;
};

export const dbSetSetting = async (key: string, value: string): Promise<void> => {
  const database = await getDatabase();
  await database.runAsync(
    'INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)',
    [key, value]
  );
};

export const dbGetAllSettings = async (): Promise<Record<string, string>> => {
  const database = await getDatabase();
  const result = await database.getAllAsync<any>('SELECT * FROM settings');

  const settings: Record<string, string> = {};
  for (const row of result) {
    settings[row.key] = row.value;
  }
  return settings;
};
