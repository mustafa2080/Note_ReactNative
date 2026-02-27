export interface NoteAttachment {
  id: string;
  name: string;       // اسم الملف الأصلي مثلاً "report.pdf"
  uri: string;        // المسار المحلي بعد الـ copy
  mimeType: string;   // "application/pdf" | "application/msword" | "text/plain" | etc.
  size: number;       // bytes
  addedAt: string;    // ISO date
}

export interface Note {
  id: string;
  title: string;
  content: string;
  summary?: string;
  imageUri?: string;
  audioUri?: string;
  attachments?: NoteAttachment[];   // ← جديد
  tags: string[];
  isPinned: boolean;
  isArchived: boolean;
  isFavorite?: boolean;
  isLocked?: boolean;
  reminderDate?: string;
  orderIndex: number;
  checklistItems?: ChecklistItem[];
  noteColor?: string;
  mood?: 'happy' | 'neutral' | 'sad' | 'excited' | 'anxious';
  createdAt: string;
  updatedAt: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  language: 'en' | 'ar';
  accentColor: string;
  biometricEnabled: boolean;
  dailyReminderEnabled: boolean;
  dailyReminderTime: string;
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
}

export type FilterTab = 'all' | 'pinned' | 'archived' | 'favorites';

export type ViewMode = 'grid' | 'list';

export type SortOption = 'updatedAt' | 'createdAt' | 'title' | 'orderIndex';

export interface FilterOptions {
  tags: string[];
  isPinned?: boolean;
  isArchived?: boolean;
  dateFrom?: string;
  dateTo?: string;
}

export interface NoteFilter {
  search: string;
  sortBy: SortOption;
  filterBy: 'all' | 'pinned' | 'archived' | 'tagged';
  selectedTag?: string;
}

export interface DashboardStats {
  total: number;
  archived: number;
  pinned: number;
  thisMonth: number;
  byTag: Record<string, number>;
}
