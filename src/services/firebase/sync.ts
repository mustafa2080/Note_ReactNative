import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { firestore } from './config';
import { Note } from '../../types';

export const syncService = {
  uploadNote: async (userId: string, note: Note): Promise<void> => {
    const noteRef = doc(firestore, 'users', userId, 'notes', note.id);
    await setDoc(noteRef, {
      ...note,
      tags: note.tags,
      checklist: note.checklist ?? [],
      syncedAt: Timestamp.now(),
    });
  },

  downloadNotes: async (userId: string): Promise<Note[]> => {
    const notesRef = collection(firestore, 'users', userId, 'notes');
    const q = query(notesRef, orderBy('updatedAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        ...data,
        id: doc.id,
        syncedAt: undefined,
      } as Note;
    });
  },

  deleteNote: async (userId: string, noteId: string): Promise<void> => {
    const noteRef = doc(firestore, 'users', userId, 'notes', noteId);
    await deleteDoc(noteRef);
  },

  syncAll: async (userId: string, localNotes: Note[]): Promise<Note[]> => {
    const remoteNotes = await syncService.downloadNotes(userId);
    const remoteMap = new Map(remoteNotes.map((n) => [n.id, n]));
    const localMap = new Map(localNotes.map((n) => [n.id, n]));

    const merged: Note[] = [];

    // Merge: prefer newer updatedAt
    for (const [id, local] of localMap) {
      const remote = remoteMap.get(id);
      if (!remote || local.updatedAt >= remote.updatedAt) {
        merged.push(local);
        await syncService.uploadNote(userId, local);
      } else {
        merged.push(remote);
      }
    }

    // Add remote-only notes
    for (const [id, remote] of remoteMap) {
      if (!localMap.has(id)) {
        merged.push(remote);
      }
    }

    return merged;
  },
};
