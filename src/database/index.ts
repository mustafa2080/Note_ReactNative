import * as SQLite from 'expo-sqlite';
<<<<<<< HEAD
import { Note } from '../types';
=======
import { Note, AppSettings } from '../types';
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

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
<<<<<<< HEAD
      noteColor TEXT,
      mood TEXT,
      attachments TEXT NOT NULL DEFAULT '[]',
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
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
<<<<<<< HEAD

  // Migrations for existing DBs
  try { await database.execAsync(`ALTER TABLE notes ADD COLUMN noteColor TEXT;`); } catch (_) { }
  try { await database.execAsync(`ALTER TABLE notes ADD COLUMN mood TEXT;`); } catch (_) { }
  try { await database.execAsync(`ALTER TABLE notes ADD COLUMN attachments TEXT NOT NULL DEFAULT '[]';`); } catch (_) { }
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
};

// ─── Notes ────────────────────────────────────────────────────────────────────

export const dbGetAllNotes = async (): Promise<Note[]> => {
  const database = await getDatabase();
<<<<<<< HEAD
  const result = await database.getAllAsync<any>('SELECT * FROM notes ORDER BY isPinned DESC, updatedAt DESC');

  return result.map(row => ({
    ...row,
    tags: JSON.parse(row.tags),
    checklistItems: JSON.parse(row.checklistItems),
    attachments: JSON.parse(row.attachments),
    isPinned: Boolean(row.isPinned),
    isArchived: Boolean(row.isArchived)
  }));
=======
  const rows = await database.getAllAsync<any>(
    'SELECT * FROM notes ORDER BY isPinned DESC, orderIndex ASC, updatedAt DESC'
  );
  return rows.map(deserializeNote);
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
};

export const dbGetNoteById = async (id: string): Promise<Note | null> => {
  const database = await getDatabase();
  const row = await database.getFirstAsync<any>('SELECT * FROM notes WHERE id = ?', [id]);
<<<<<<< HEAD

  if (!row) return null;

  return {
    ...row,
    tags: JSON.parse(row.tags),
    checklistItems: JSON.parse(row.checklistItems),
    attachments: JSON.parse(row.attachments),
    isPinned: Boolean(row.isPinned),
    isArchived: Boolean(row.isArchived)
  };
=======
  return row ? deserializeNote(row) : null;
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
};

export const dbInsertNote = async (note: Note): Promise<void> => {
  const database = await getDatabase();
  await database.runAsync(
<<<<<<< HEAD
    `INSERT INTO notes (id, title, content, summary, imageUri, audioUri, tags, isPinned, isArchived, reminderDate, orderIndex, checklistItems, noteColor, mood, attachments, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      note.id, note.title, note.content, note.summary ?? null, note.imageUri ?? null, note.audioUri ?? null,
      JSON.stringify(note.tags), note.isPinned ? 1 : 0, note.isArchived ? 1 : 0,
      note.reminderDate ?? null, note.orderIndex, JSON.stringify(note.checklistItems ?? []),
      note.noteColor ?? null, note.mood ?? null, JSON.stringify(note.attachments ?? []),
      note.createdAt, note.updatedAt
=======
    `INSERT INTO notes (id, title, content, summary, imageUri, audioUri, tags, isPinned, isArchived, reminderDate, orderIndex, checklistItems, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      note.id, note.title, note.content, note.summary ?? null,
      note.imageUri ?? null, note.audioUri ?? null,
      JSON.stringify(note.tags), note.isPinned ? 1 : 0,
      note.isArchived ? 1 : 0, note.reminderDate ?? null,
      note.orderIndex, JSON.stringify(note.checklistItems ?? []),
      note.createdAt, note.updatedAt,
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
    ]
  );
};

export const dbUpdateNote = async (note: Note): Promise<void> => {
  const database = await getDatabase();
  await database.runAsync(
<<<<<<< HEAD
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
=======
    `UPDATE notes SET title=?, content=?, summary=?, imageUri=?, audioUri=?, tags=?, isPinned=?, isArchived=?, reminderDate=?, orderIndex=?, checklistItems=?, updatedAt=?
     WHERE id=?`,
    [
      note.title, note.content, note.summary ?? null,
      note.imageUri ?? null, note.audioUri ?? null,
      JSON.stringify(note.tags), note.isPinned ? 1 : 0,
      note.isArchived ? 1 : 0, note.reminderDate ?? null,
      note.orderIndex, JSON.stringify(note.checklistItems ?? []),
      note.updatedAt, note.id,
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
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
<<<<<<< HEAD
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
=======
  const rows = await database.getAllAsync<any>(
    `SELECT * FROM notes WHERE (title LIKE ? OR content LIKE ? OR tags LIKE ?) AND isArchived = 0
     ORDER BY isPinned DESC, updatedAt DESC`,
    [q, q, q]
  );
  return rows.map(deserializeNote);
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
};

export const dbUpdateNoteOrder = async (updates: { id: string; orderIndex: number }[]): Promise<void> => {
  const database = await getDatabase();
<<<<<<< HEAD

  // Use a transaction for multiple updates
  await database.withTransactionAsync(async () => {
    for (const u of updates) {
      await database.runAsync('UPDATE notes SET orderIndex = ? WHERE id = ?', [u.orderIndex, u.id]);
=======
  await database.withTransactionAsync(async () => {
    for (const update of updates) {
      await database.runAsync('UPDATE notes SET orderIndex = ? WHERE id = ?', [update.orderIndex, update.id]);
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
    }
  });
};

// ─── Settings ─────────────────────────────────────────────────────────────────

export const dbGetSetting = async (key: string): Promise<string | null> => {
  const database = await getDatabase();
<<<<<<< HEAD
  const row = await database.getFirstAsync<any>('SELECT value FROM settings WHERE key = ?', [key]);
  return row ? row.value : null;
=======
  const row = await database.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key]);
  return row?.value ?? null;
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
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
<<<<<<< HEAD
  const result = await database.getAllAsync<any>('SELECT * FROM settings');

  const settings: Record<string, string> = {};
  for (const row of result) {
    settings[row.key] = row.value;
  }
  return settings;
};
=======
  const rows = await database.getAllAsync<{ key: string; value: string }>('SELECT key, value FROM settings');
  return Object.fromEntries(rows.map(r => [r.key, r.value]));
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

const deserializeNote = (row: any): Note => ({
  id: row.id,
  title: row.title,
  content: row.content,
  summary: row.summary ?? undefined,
  imageUri: row.imageUri ?? undefined,
  audioUri: row.audioUri ?? undefined,
  tags: JSON.parse(row.tags || '[]'),
  isPinned: row.isPinned === 1,
  isArchived: row.isArchived === 1,
  reminderDate: row.reminderDate ?? undefined,
  orderIndex: row.orderIndex,
  checklistItems: JSON.parse(row.checklistItems || '[]'),
  createdAt: row.createdAt,
  updatedAt: row.updatedAt,
});
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
