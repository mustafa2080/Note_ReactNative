import { useAppStore } from '../store';
import { noteRepository } from '../database';
import { Note } from '../types';
import { useCallback } from 'react';

export const useNotes = () => {
  const { notes, filter, setNotes, addNote, updateNote, deleteNote } = useAppStore();

  const filteredNotes = useCallback(() => {
    let result = [...notes];

    // Filter by archived / pinned
    if (filter.filterBy === 'all') {
      result = result.filter((n) => !n.isArchived);
    } else if (filter.filterBy === 'pinned') {
      result = result.filter((n) => n.isPinned && !n.isArchived);
    } else if (filter.filterBy === 'archived') {
      result = result.filter((n) => n.isArchived);
    } else if (filter.filterBy === 'tagged' && filter.selectedTag) {
      result = result.filter(
        (n) => n.tags.includes(filter.selectedTag!) && !n.isArchived
      );
    }

    // Search
    if (filter.search) {
      const q = filter.search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.content.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort
    result.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      switch (filter.sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'createdAt':
          return b.createdAt.localeCompare(a.createdAt);
        case 'orderIndex':
          return a.orderIndex - b.orderIndex;
        default:
          return b.updatedAt.localeCompare(a.updatedAt);
      }
    });

    return result;
  }, [notes, filter]);

  const loadNotes = useCallback(async () => {
    const all = await noteRepository.getAll();
    setNotes(all);
  }, [setNotes]);

  const createNote = useCallback(
    async (note: Note) => {
      await noteRepository.create(note);
      addNote(note);
    },
    [addNote]
  );

  const editNote = useCallback(
    async (id: string, updates: Partial<Note>) => {
      await noteRepository.update(id, updates);
      updateNote(id, updates);
    },
    [updateNote]
  );

  const removeNote = useCallback(
    async (id: string) => {
      await noteRepository.delete(id);
      deleteNote(id);
    },
    [deleteNote]
  );

  const getAllTags = useCallback(() => {
    const tagSet = new Set<string>();
    notes.forEach((n) => n.tags.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet);
  }, [notes]);

  const getNotesForDate = useCallback(
    (dateStr: string) => {
      return notes.filter((n) => n.createdAt.startsWith(dateStr));
    },
    [notes]
  );

  return {
    notes,
    filteredNotes: filteredNotes(),
    loadNotes,
    createNote,
    editNote,
    removeNote,
    getAllTags,
    getNotesForDate,
  };
};
