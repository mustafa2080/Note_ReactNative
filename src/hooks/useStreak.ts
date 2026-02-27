import { useMemo } from 'react';
import { useNotesStore } from '../store/notesStore';

export interface StreakInfo {
  currentStreak: number;    // consecutive days ending today (or yesterday)
  longestStreak: number;
  totalDays: number;
  last7: boolean[];         // true = wrote that day (Sun→Sat or Mon→Sun, last 7 days)
  todayWritten: boolean;
  moodStats: Record<string, number>; // mood → count
}

/**
 * Computes writing streak & mood stats purely from the zustand notes store.
 * No extra DB calls needed – the store already holds all notes.
 */
export const useStreak = (): StreakInfo => {
  const notes = useNotesStore(s => s.notes);

  return useMemo(() => {
    // ── unique writing days ──────────────────────────────────────────────────
    const daySet = new Set<string>();
    const moodStats: Record<string, number> = {};

    notes.forEach(n => {
      daySet.add(n.createdAt.slice(0, 10));
      if (n.mood) moodStats[n.mood] = (moodStats[n.mood] ?? 0) + 1;
    });

    const sortedDays = Array.from(daySet).sort();

    // ── streak calculation ───────────────────────────────────────────────────
    const today = new Date();
    const todayStr = today.toISOString().slice(0, 10);

    const prevDate = (iso: string, offset = 1) => {
      const d = new Date(iso);
      d.setDate(d.getDate() - offset);
      return d.toISOString().slice(0, 10);
    };

    // current streak: walk backwards from today
    let currentStreak = 0;
    let cursor = todayStr;
    while (daySet.has(cursor)) {
      currentStreak++;
      cursor = prevDate(cursor);
    }
    // if nothing today, check if yesterday ended the streak
    if (currentStreak === 0) {
      cursor = prevDate(todayStr);
      while (daySet.has(cursor)) {
        currentStreak++;
        cursor = prevDate(cursor);
      }
    }

    // longest streak: O(n) scan
    let longestStreak = 0;
    let run = 0;
    for (let i = 0; i < sortedDays.length; i++) {
      if (i === 0) {
        run = 1;
      } else {
        const expected = prevDate(sortedDays[i]);
        run = sortedDays[i - 1] === expected ? run + 1 : 1;
      }
      if (run > longestStreak) longestStreak = run;
    }

    // ── last 7 days boolean array ────────────────────────────────────────────
    const last7: boolean[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      last7.push(daySet.has(d.toISOString().slice(0, 10)));
    }

    return {
      currentStreak,
      longestStreak,
      totalDays: sortedDays.length,
      last7,
      todayWritten: daySet.has(todayStr),
      moodStats,
    };
  }, [notes]);
};
