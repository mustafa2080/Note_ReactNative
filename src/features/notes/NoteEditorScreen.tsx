<<<<<<< HEAD
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { AudioModule, RecordingPresets, useAudioPlayer, useAudioRecorder } from 'expo-audio';
import * as ImagePicker from 'expo-image-picker';
import * as Notifications from 'expo-notifications';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView, Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { useTheme } from '../../hooks/useTheme';
import { generateSummary } from '../../services/ai/summaryService';
import { useNotesStore } from '../../store/notesStore';
import { COLORS, FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../../theme';
import { ChecklistItem, Note } from '../../types';
import { formatDateTime, generateId } from '../../utils';

// ─── Mood config ─────────────────────────────────────────────────────────────
type MoodType = 'happy' | 'neutral' | 'sad' | 'excited' | 'anxious';
const MOODS: { key: MoodType; icon: string; label: string }[] = [
  { key: 'happy', icon: '😊', label: 'Happy' },
  { key: 'excited', icon: '🤩', label: 'Excited' },
  { key: 'neutral', icon: '😐', label: 'Neutral' },
  { key: 'anxious', icon: '😰', label: 'Anxious' },
  { key: 'sad', icon: '😢', label: 'Sad' },
];

// ─── Note Templates ───────────────────────────────────────────────────────────
interface NoteTemplate {
  id: string;
  name: string;
  icon: string;
  title: string;
  content: string;
}

const NOTE_TEMPLATES: NoteTemplate[] = [
  {
    id: 'meeting',
    name: 'Meeting Notes',
    icon: '📋',
    title: 'Meeting Notes',
    content: '## Attendees\n- \n\n## Agenda\n1. \n\n## Discussion\n\n\n## Action Items\n- [ ] \n\n## Next Meeting\n',
  },
  {
    id: 'todo',
    name: 'To-Do List',
    icon: '✅',
    title: 'To-Do List',
    content: '## Today\n- [ ] \n- [ ] \n\n## This Week\n- [ ] \n- [ ] \n\n## Someday\n- [ ] \n',
  },
  {
    id: 'journal',
    name: 'Daily Journal',
    icon: '📔',
    title: `Journal – ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`,
    content: '## How I\'m Feeling\n\n\n## Highlights of the Day\n\n\n## What I Learned\n\n\n## Gratitude\n1. \n2. \n3. \n',
  },
  {
    id: 'brainstorm',
    name: 'Brainstorm',
    icon: '💡',
    title: 'Brainstorm Session',
    content: '## Problem / Goal\n\n\n## Ideas\n- \n- \n- \n\n## Best Options\n\n\n## Next Steps\n',
  },
  {
    id: 'recipe',
    name: 'Recipe',
    icon: '🍳',
    title: 'Recipe Name',
    content: '## Ingredients\n- \n- \n\n## Instructions\n1. \n2. \n\n## Tips & Notes\n',
  },
  {
    id: 'blank',
    name: 'Blank Note',
    icon: '📄',
    title: '',
    content: '',
  },
];
=======
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View, ScrollView, TextInput, StyleSheet, TouchableOpacity,
  Text, Image, Alert, KeyboardAvoidingView, Platform,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useAudioRecorder, AudioModule, RecordingPresets } from 'expo-audio';
import { useNotesStore } from '../../store/notesStore';
import { useTheme } from '../../hooks/useTheme';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { ChecklistItem, Note } from '../../types';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW, COLORS } from '../../theme';
import { generateId, formatDateTime } from '../../utils';
import { generateSummary } from '../../services/ai/summaryService';
import { scheduleNoteReminder } from '../../services/notifications';
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

export const NoteEditorScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
<<<<<<< HEAD
  const { width } = useWindowDimensions();
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

  const { notes, createNote, updateNote, deleteNote, settings } = useNotesStore();
  const existingNote = id && id !== 'new' ? notes.find(n => n.id === id) : null;

<<<<<<< HEAD
  const isNew = !existingNote;

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const [title, setTitle] = useState(existingNote?.title ?? '');
  const [content, setContent] = useState(existingNote?.content ?? '');
  const [tags, setTags] = useState<string[]>(existingNote?.tags ?? []);
  const [imageUri, setImageUri] = useState(existingNote?.imageUri);
  const [audioUri, setAudioUri] = useState(existingNote?.audioUri);
  const [isPinned, setIsPinned] = useState(existingNote?.isPinned ?? false);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(existingNote?.checklistItems ?? []);
  const [summary, setSummary] = useState(existingNote?.summary ?? '');
  const [showTagModal, setShowTagModal] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [noteId, setNoteId] = useState<string | null>(existingNote?.id ?? null);

<<<<<<< HEAD
  // ── Feature 1: Note Color ──────────────────────────────────────────────────
  const [noteColor, setNoteColor] = useState<string>(existingNote?.noteColor ?? 'none');
  const [showColorPicker, setShowColorPicker] = useState(false);

  // ── Feature 2: Mood ────────────────────────────────────────────────────────
  const [mood, setMood] = useState<MoodType | undefined>(existingNote?.mood);
  const [showMoodPicker, setShowMoodPicker] = useState(false);

  // ── NEW Feature: Note Templates ────────────────────────────────────────────
  const [showTemplates, setShowTemplates] = useState(isNew);

  // ── NEW Feature: Reminder ──────────────────────────────────────────────────
  const [reminderDate, setReminderDate] = useState<Date | undefined>(
    existingNote?.reminderDate ? new Date(existingNote.reminderDate) : undefined
  );
  const [showReminderPicker, setShowReminderPicker] = useState(false);

  // ── Audio ──────────────────────────────────────────────────────────────────
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const playbackTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const audioPlayer = useAudioPlayer(audioUri ?? null);

  // resolve background color for current note
  const noteColorEntry = COLORS.noteColors.find(c => c.key === noteColor);
  const noteBg = noteColorEntry
    ? (isDark ? noteColorEntry.dark : noteColorEntry.light)
    : colors.background;
  const resolvedBg = noteBg === 'transparent' ? colors.background : noteBg;

  // ── NEW Feature: Word Count ────────────────────────────────────────────────
  const wordCount = useMemo(() => {
    const text = content.trim();
    if (!text) return 0;
    return text.split(/\s+/).filter(w => w.length > 0).length;
  }, [content]);

  const charCount = useMemo(() => content.length, [content]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
    };
  }, []);
=======
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

  const autoSave = useCallback((updates: Partial<Note>) => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(async () => {
      if (noteId) {
        await updateNote(noteId, updates);
      }
    }, 800);
  }, [noteId, updateNote]);

<<<<<<< HEAD
=======
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, []);

>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const handleSave = async () => {
    if (!title.trim() && !content.trim() && checklistItems.length === 0) {
      router.back();
      return;
    }
    setIsSaving(true);
    try {
<<<<<<< HEAD
      const data = {
        title, content, tags, imageUri, audioUri, isPinned,
        checklistItems, summary, noteColor, mood,
        reminderDate: reminderDate?.toISOString(),
      };
=======
      const data = { title, content, tags, imageUri, audioUri, isPinned, checklistItems, summary };
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
      if (noteId) {
        await updateNote(noteId, data);
      } else {
        const newNote = await createNote(data);
        setNoteId(newNote.id);
      }
      router.back();
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Note', 'Are you sure? This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          if (noteId) await deleteNote(noteId);
          router.back();
        },
      },
    ]);
  };

<<<<<<< HEAD
  // ── NEW Feature: Share Note ────────────────────────────────────────────────
  const handleShare = async () => {
    const shareText = [
      title ? `📝 ${title}` : '📝 Untitled',
      '',
      content || '',
      tags.length > 0 ? `\nTags: ${tags.map(t => '#' + t).join(' ')}` : '',
    ].join('\n').trim();

    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        // For text, we need to use expo-sharing with a temp file or Share API
        const { Share } = require('react-native');
        await Share.share({ message: shareText, title: title || 'Note' });
      } else {
        const { Share } = require('react-native');
        await Share.share({ message: shareText, title: title || 'Note' });
      }
    } catch {
      // User cancelled sharing
    }
  };

  // ── NEW Feature: Schedule Reminder ────────────────────────────────────────
  const scheduleReminder = async (date: Date) => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Please allow notifications to set reminders.');
        return;
      }

      // Cancel existing reminder if any
      if (noteId) {
        await Notifications.cancelScheduledNotificationAsync(`reminder_${noteId}`).catch(() => { });
      }

      const trigger = date.getTime() - Date.now();
      if (trigger <= 0) {
        Alert.alert('Invalid time', 'Please pick a future date & time.');
        return;
      }

      await Notifications.scheduleNotificationAsync({
        identifier: noteId ? `reminder_${noteId}` : `reminder_new`,
        content: {
          title: '🔔 Note Reminder',
          body: title || 'You have a note reminder!',
          data: { noteId },
        },
        trigger: { seconds: Math.floor(trigger / 1000), type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL },
      });

      setReminderDate(date);
      autoSave({ reminderDate: date.toISOString() });
      Alert.alert('Reminder set!', `You'll be reminded on ${date.toLocaleString()}`);
    } catch (err) {
      Alert.alert('Error', 'Failed to schedule reminder.');
    }
  };

  const clearReminder = async () => {
    if (noteId) {
      await Notifications.cancelScheduledNotificationAsync(`reminder_${noteId}`).catch(() => { });
    }
    setReminderDate(undefined);
    autoSave({ reminderDate: undefined });
  };

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
    });
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      autoSave({ imageUri: uri });
    }
  };

<<<<<<< HEAD
  // ── Recording ──────────────────────────────────────────────────────────────
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const startRecording = async () => {
    try {
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required', 'Microphone access is needed to record audio.');
        return;
      }
<<<<<<< HEAD
      if (isPlaying) {
        audioPlayer.pause();
        if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
        setIsPlaying(false);
        setPlaybackProgress(0);
      }
      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
      setIsRecording(true);
    } catch {
=======
      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
      setIsRecording(true);
    } catch (e) {
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
      Alert.alert('Error', 'Could not start recording.');
    }
  };

  const stopRecording = async () => {
    try {
      await audioRecorder.stop();
      const uri = audioRecorder.uri;
      setIsRecording(false);
      if (uri) {
        setAudioUri(uri);
        autoSave({ audioUri: uri });
      }
<<<<<<< HEAD
    } catch {
=======
    } catch (e) {
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
      setIsRecording(false);
    }
  };

<<<<<<< HEAD
  // ── Playback ───────────────────────────────────────────────────────────────
  const handlePlayPause = () => {
    if (!audioUri) return;
    try {
      if (isPlaying) {
        audioPlayer.pause();
        if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
        setIsPlaying(false);
      } else {
        audioPlayer.play();
        setIsPlaying(true);
        playbackTimerRef.current = setInterval(() => {
          const dur = audioPlayer.duration ?? 0;
          const pos = audioPlayer.currentTime ?? 0;
          if (dur > 0) setPlaybackProgress(pos / dur);
          if (pos >= dur && dur > 0) {
            setIsPlaying(false);
            setPlaybackProgress(0);
            if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
          }
        }, 200);
      }
    } catch (e) {
      setIsPlaying(false);
    }
  };

  const handleRemoveAudio = () => {
    if (isPlaying) {
      audioPlayer.pause();
      if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
    }
    setIsPlaying(false);
    setPlaybackProgress(0);
    setAudioUri(undefined);
    autoSave({ audioUri: undefined });
  };

  // ── Summary ────────────────────────────────────────────────────────────────
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const handleGenerateSummary = async () => {
    if (!content.trim()) return;
    setIsSummaryLoading(true);
    try {
      const result = await generateSummary(content);
      setSummary(result);
      setShowSummary(true);
      autoSave({ summary: result });
    } finally {
      setIsSummaryLoading(false);
    }
  };

<<<<<<< HEAD
  // ── Checklist ──────────────────────────────────────────────────────────────
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const addChecklistItem = () => {
    const item: ChecklistItem = { id: generateId(), text: '', checked: false };
    const updated = [...checklistItems, item];
    setChecklistItems(updated);
    autoSave({ checklistItems: updated });
  };

  const toggleChecklistItem = (itemId: string) => {
    const updated = checklistItems.map(i => i.id === itemId ? { ...i, checked: !i.checked } : i);
    setChecklistItems(updated);
    autoSave({ checklistItems: updated });
  };

  const updateChecklistText = (itemId: string, text: string) => {
    const updated = checklistItems.map(i => i.id === itemId ? { ...i, text } : i);
    setChecklistItems(updated);
    autoSave({ checklistItems: updated });
  };

  const removeChecklistItem = (itemId: string) => {
    const updated = checklistItems.filter(i => i.id !== itemId);
    setChecklistItems(updated);
    autoSave({ checklistItems: updated });
  };

<<<<<<< HEAD
  // ── Tags ───────────────────────────────────────────────────────────────────
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const addTag = () => {
    const tag = newTag.trim().toLowerCase();
    if (tag && !tags.includes(tag)) {
      const updated = [...tags, tag];
      setTags(updated);
      autoSave({ tags: updated });
    }
    setNewTag('');
    setShowTagModal(false);
  };

  const removeTag = (tag: string) => {
    const updated = tags.filter(t => t !== tag);
    setTags(updated);
    autoSave({ tags: updated });
  };

<<<<<<< HEAD
  // ── Apply Template ─────────────────────────────────────────────────────────
  const applyTemplate = (template: NoteTemplate) => {
    setTitle(template.title);
    setContent(template.content);
    setShowTemplates(false);
  };

  const currentMoodObj = mood ? MOODS.find(m => m.key === mood) : null;

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: resolvedBg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.xs, backgroundColor: resolvedBg, borderBottomColor: colors.border }]}>
=======
  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.xs, backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        <TouchableOpacity onPress={handleSave} disabled={isSaving} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
          {isSaving && <ActivityIndicator size="small" color={colors.primary} />}
        </TouchableOpacity>
        <View style={styles.spacer} />
<<<<<<< HEAD

        {currentMoodObj && (
          <TouchableOpacity onPress={() => setShowMoodPicker(true)} style={styles.moodBadge}>
            <Text style={styles.moodEmoji}>{currentMoodObj.icon}</Text>
          </TouchableOpacity>
        )}

        {/* Reminder indicator */}
        {reminderDate && (
          <TouchableOpacity onPress={() => setShowReminderPicker(true)} style={styles.reminderBadge}>
            <Ionicons name="alarm" size={16} color={colors.primary} />
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={() => setShowColorPicker(true)} style={[styles.colorDot, { backgroundColor: noteColorEntry && noteColorEntry.light !== 'transparent' ? (isDark ? noteColorEntry.dark : noteColorEntry.light) : colors.border }]}>
          <Ionicons name="color-palette-outline" size={14} color={colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { setIsPinned(!isPinned); autoSave({ isPinned: !isPinned }); }}>
          <Ionicons name={isPinned ? 'pin' : 'pin-outline'} size={22} color={isPinned ? colors.primary : colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleShare}>
          <Ionicons name="share-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
=======
        <TouchableOpacity onPress={() => { setIsPinned(!isPinned); autoSave({ isPinned: !isPinned }); }}>
          <Ionicons name={isPinned ? 'pin' : 'pin-outline'} size={22} color={isPinned ? colors.primary : colors.textSecondary} />
        </TouchableOpacity>
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        <TouchableOpacity onPress={handleGenerateSummary} disabled={isSummaryLoading}>
          {isSummaryLoading
            ? <ActivityIndicator size="small" color={colors.primary} />
            : <Ionicons name="sparkles-outline" size={22} color={colors.primary} />
          }
        </TouchableOpacity>
        {noteId && (
          <TouchableOpacity onPress={handleDelete}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <TextInput
          style={[styles.titleInput, { color: colors.textPrimary }]}
          placeholder="Title"
          placeholderTextColor={colors.textTertiary}
          value={title}
          onChangeText={t => { setTitle(t); autoSave({ title: t }); }}
          multiline
          maxLength={200}
        />

        {existingNote && (
          <Text style={[styles.dateText, { color: colors.textTertiary }]}>
            {formatDateTime(existingNote.updatedAt, settings.language)}
          </Text>
        )}

<<<<<<< HEAD
        {/* Reminder Banner */}
        {reminderDate && (
          <TouchableOpacity
            onPress={() => setShowReminderPicker(true)}
            style={[styles.reminderBanner, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '40' }]}
          >
            <Ionicons name="alarm-outline" size={14} color={colors.primary} />
            <Text style={[styles.reminderText, { color: colors.primary }]} numberOfLines={1}>
              Reminder: {reminderDate.toLocaleString()}
            </Text>
            <TouchableOpacity onPress={clearReminder} style={styles.reminderClearBtn}>
              <Ionicons name="close" size={14} color={colors.primary} />
            </TouchableOpacity>
          </TouchableOpacity>
        )}

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        {/* Summary */}
        {showSummary && summary && (
          <View style={[styles.summaryBox, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '40' }]}>
            <View style={styles.summaryHeader}>
              <Ionicons name="sparkles" size={14} color={colors.primary} />
              <Text style={[styles.summaryLabel, { color: colors.primary }]}>AI Summary</Text>
              <TouchableOpacity onPress={() => setShowSummary(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.summaryText, { color: colors.textSecondary }]}>{summary}</Text>
          </View>
        )}

        {/* Image */}
        {imageUri && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUri }} style={styles.noteImage} resizeMode="cover" />
            <TouchableOpacity style={styles.removeImage} onPress={() => { setImageUri(undefined); autoSave({ imageUri: undefined }); }}>
              <Ionicons name="close-circle" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        {/* Content */}
        <TextInput
          style={[styles.contentInput, { color: colors.textPrimary }]}
          placeholder="Start writing..."
          placeholderTextColor={colors.textTertiary}
          value={content}
          onChangeText={t => { setContent(t); autoSave({ content: t }); }}
          multiline
          textAlignVertical="top"
        />

<<<<<<< HEAD
        {/* Word Count */}
        {(wordCount > 0 || charCount > 0) && (
          <View style={styles.wordCountRow}>
            <Text style={[styles.wordCountText, { color: colors.textTertiary }]}>
              {wordCount} {wordCount === 1 ? 'word' : 'words'} · {charCount} chars
            </Text>
          </View>
        )}

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        {/* Checklist */}
        {checklistItems.length > 0 && (
          <View style={styles.checklist}>
            {checklistItems.map(item => (
              <View key={item.id} style={styles.checklistItem}>
                <TouchableOpacity onPress={() => toggleChecklistItem(item.id)}>
                  <Ionicons
                    name={item.checked ? 'checkbox' : 'square-outline'}
                    size={22}
                    color={item.checked ? colors.success : colors.textTertiary}
                  />
                </TouchableOpacity>
                <TextInput
                  style={[styles.checklistInput, { color: colors.textPrimary }, item.checked && styles.checkedText]}
                  value={item.text}
                  onChangeText={t => updateChecklistText(item.id, t)}
                  placeholder="List item..."
                  placeholderTextColor={colors.textTertiary}
                />
                <TouchableOpacity onPress={() => removeChecklistItem(item.id)}>
                  <Ionicons name="close" size={18} color={colors.textTertiary} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

<<<<<<< HEAD
        {/* Audio Player */}
        {audioUri && (
          <View style={[styles.audioNote, { backgroundColor: colors.primary + '15', borderColor: colors.primary + '30', borderWidth: 1 }]}>
            <TouchableOpacity onPress={handlePlayPause} style={[styles.playBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={18} color="#fff" />
            </TouchableOpacity>
            <View style={styles.audioInfo}>
              <Text style={[styles.audioLabel, { color: colors.primary }]}>
                {isRecording ? 'Recording...' : isPlaying ? 'Playing...' : 'Voice note'}
              </Text>
              <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
                <View style={[styles.progressFill, { backgroundColor: colors.primary, width: `${playbackProgress * 100}%` }]} />
              </View>
            </View>
            <TouchableOpacity onPress={handleRemoveAudio} style={styles.removeAudioBtn}>
              <Ionicons name="close-circle" size={22} color={colors.textTertiary} />
=======
        {/* Audio */}
        {audioUri && (
          <View style={[styles.audioNote, { backgroundColor: colors.primary + '15' }]}>
            <Ionicons name="mic" size={20} color={colors.primary} />
            <Text style={[styles.audioLabel, { color: colors.primary }]}>Voice note recorded</Text>
            <TouchableOpacity onPress={() => { setAudioUri(undefined); autoSave({ audioUri: undefined }); }}>
              <Ionicons name="close" size={18} color={colors.primary} />
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
            </TouchableOpacity>
          </View>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <View style={styles.tags}>
            {tags.map((tag, i) => (
              <TouchableOpacity key={tag} onPress={() => removeTag(tag)} activeOpacity={0.7}>
                <Badge label={`${tag} ×`} color={COLORS.tagColors[i % COLORS.tagColors.length]} />
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom toolbar */}
<<<<<<< HEAD
      <View style={[styles.toolbar, { backgroundColor: resolvedBg, borderTopColor: colors.border, paddingBottom: insets.bottom + SPACING.xs }]}>
=======
      <View style={[styles.toolbar, { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: insets.bottom + SPACING.xs }]}>
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        <TouchableOpacity style={styles.toolBtn} onPress={pickImage}>
          <Ionicons name="image-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={isRecording ? stopRecording : startRecording}>
          <Ionicons
            name={isRecording ? 'stop-circle' : 'mic-outline'}
            size={22}
            color={isRecording ? colors.danger : colors.textSecondary}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={addChecklistItem}>
          <Ionicons name="checkbox-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={() => setShowTagModal(true)}>
          <Ionicons name="pricetag-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
<<<<<<< HEAD
        {/* Reminder button */}
        <TouchableOpacity style={styles.toolBtn} onPress={() => setShowReminderPicker(true)}>
          <Ionicons
            name={reminderDate ? 'alarm' : 'alarm-outline'}
            size={22}
            color={reminderDate ? colors.primary : colors.textSecondary}
          />
        </TouchableOpacity>
        {/* Templates button */}
        <TouchableOpacity style={styles.toolBtn} onPress={() => setShowTemplates(true)}>
          <Ionicons name="copy-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={() => setShowMoodPicker(true)}>
          <Text style={styles.moodToolEmoji}>{currentMoodObj ? currentMoodObj.icon : '🙂'}</Text>
        </TouchableOpacity>
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        <View style={styles.spacer} />
        <TouchableOpacity style={[styles.saveBtn, { backgroundColor: colors.primary }]} onPress={handleSave} disabled={isSaving}>
          <Text style={styles.saveBtnText}>Save</Text>
        </TouchableOpacity>
      </View>

      {/* Tag modal */}
      <Modal visible={showTagModal} onClose={() => setShowTagModal(false)} title="Add Tag">
        <TextInput
          style={[styles.tagInput, { color: colors.textPrimary, backgroundColor: colors.background, borderColor: colors.border }]}
          placeholder="Enter tag name..."
          placeholderTextColor={colors.textTertiary}
          value={newTag}
          onChangeText={setNewTag}
          autoFocus
          onSubmitEditing={addTag}
        />
        <Button label="Add Tag" onPress={addTag} fullWidth />
      </Modal>
<<<<<<< HEAD

      {/* Color Picker Modal */}
      <Modal visible={showColorPicker} onClose={() => setShowColorPicker(false)} title="Note Color">
        <View style={styles.colorGrid}>
          {COLORS.noteColors.map(c => {
            const bg = isDark ? c.dark : c.light;
            const isSelected = noteColor === c.key;
            return (
              <TouchableOpacity
                key={c.key}
                onPress={() => { setNoteColor(c.key); autoSave({ noteColor: c.key }); setShowColorPicker(false); }}
                style={[styles.colorSwatch, { backgroundColor: bg === 'transparent' ? colors.background : bg, borderColor: isSelected ? colors.primary : colors.border, borderWidth: isSelected ? 2.5 : 1 }]}
              >
                {isSelected && <Ionicons name="checkmark" size={18} color={colors.primary} />}
                {!isSelected && <Text style={[styles.colorLabel, { color: colors.textSecondary }]}>{c.label}</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
      </Modal>

      {/* Mood Picker Modal */}
      <Modal visible={showMoodPicker} onClose={() => setShowMoodPicker(false)} title="How are you feeling?">
        <View style={styles.moodRow}>
          {MOODS.map(m => {
            const isSelected = mood === m.key;
            const moodColor = (COLORS.moodColors as any)[m.key];
            return (
              <TouchableOpacity
                key={m.key}
                onPress={() => { setMood(m.key); autoSave({ mood: m.key }); setShowMoodPicker(false); }}
                style={[styles.moodOption, { backgroundColor: isSelected ? moodColor + '22' : colors.card, borderColor: isSelected ? moodColor : colors.border, borderWidth: 1.5 }]}
              >
                <Text style={styles.moodOptionEmoji}>{m.icon}</Text>
                <Text style={[styles.moodOptionLabel, { color: isSelected ? moodColor : colors.textSecondary }]}>{m.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Modal>

      {/* Note Templates Modal */}
      <Modal visible={showTemplates} onClose={() => setShowTemplates(false)} title="Choose Template">
        <View style={styles.templateGrid}>
          {NOTE_TEMPLATES.map(template => (
            <TouchableOpacity
              key={template.id}
              onPress={() => applyTemplate(template)}
              style={[styles.templateCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Text style={styles.templateIcon}>{template.icon}</Text>
              <Text style={[styles.templateName, { color: colors.textPrimary }]}>{template.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Modal>

      {/* Reminder DateTime Picker */}
      {showReminderPicker && (
        <Modal visible={showReminderPicker} onClose={() => setShowReminderPicker(false)} title="Set Reminder">
          <DateTimePicker
            value={reminderDate ?? new Date(Date.now() + 60 * 60 * 1000)}
            mode="datetime"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            minimumDate={new Date()}
            onChange={(event, date) => {
              if (Platform.OS === 'android') {
                setShowReminderPicker(false);
                if (event.type === 'set' && date) {
                  scheduleReminder(date);
                }
              } else {
                if (date) setReminderDate(date);
              }
            }}
          />
          {Platform.OS === 'ios' && (
            <View style={styles.reminderActions}>
              <Button
                label="Set Reminder"
                onPress={() => {
                  setShowReminderPicker(false);
                  if (reminderDate) scheduleReminder(reminderDate);
                  else scheduleReminder(new Date(Date.now() + 60 * 60 * 1000));
                }}
                fullWidth
              />
            </View>
          )}
        </Modal>
      )}
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
<<<<<<< HEAD
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: SPACING.base, paddingBottom: SPACING.sm,
    borderBottomWidth: StyleSheet.hairlineWidth, gap: SPACING.md,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  spacer: { flex: 1 },
  moodBadge: { width: 32, height: 32, borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center' },
  moodEmoji: { fontSize: 20 },
  colorDot: { width: 28, height: 28, borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.1)' },
  reminderBadge: { width: 28, height: 28, borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center' },
=======
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: SPACING.md,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  spacer: { flex: 1 },
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  scroll: { flex: 1 },
  content: { padding: SPACING.base, gap: SPACING.sm },
  titleInput: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.bold, lineHeight: 36 },
  dateText: { fontSize: FONT_SIZE.xs },
<<<<<<< HEAD
  reminderBanner: {
    flexDirection: 'row', alignItems: 'center', gap: SPACING.xs,
    borderRadius: RADIUS.md, borderWidth: 1, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
  },
  reminderText: { flex: 1, fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  reminderClearBtn: { padding: 2 },
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  summaryBox: { borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md, gap: SPACING.xs },
  summaryHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  summaryLabel: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.semibold, flex: 1 },
  closeBtn: { marginLeft: 'auto' },
  summaryText: { fontSize: FONT_SIZE.sm, lineHeight: 20 },
  imageContainer: { borderRadius: RADIUS.lg, overflow: 'hidden', position: 'relative' },
  noteImage: { width: '100%', height: 200 },
<<<<<<< HEAD
  removeImage: { position: 'absolute', top: SPACING.xs, right: SPACING.xs, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: RADIUS.full },
  contentInput: { fontSize: FONT_SIZE.base, lineHeight: 26, minHeight: 200 },
  wordCountRow: { alignItems: 'flex-end' },
  wordCountText: { fontSize: FONT_SIZE.xs },
=======
  removeImage: {
    position: 'absolute', top: SPACING.xs, right: SPACING.xs,
    backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: RADIUS.full,
  },
  contentInput: { fontSize: FONT_SIZE.base, lineHeight: 26, minHeight: 200 },
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  checklist: { gap: SPACING.xs },
  checklistItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  checklistInput: { flex: 1, fontSize: FONT_SIZE.base, paddingVertical: SPACING.xs },
  checkedText: { textDecorationLine: 'line-through', opacity: 0.5 },
<<<<<<< HEAD
  audioNote: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, borderRadius: RADIUS.lg, padding: SPACING.md },
  playBtn: { width: 38, height: 38, borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center' },
  audioInfo: { flex: 1, gap: 6 },
  audioLabel: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  progressTrack: { height: 4, borderRadius: 2, width: '100%', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 2 },
  removeAudioBtn: { padding: 4 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  toolbar: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: SPACING.base, paddingTop: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth, gap: SPACING.xs,
  },
  toolBtn: { padding: SPACING.sm },
  moodToolEmoji: { fontSize: 20 },
  saveBtn: { paddingHorizontal: SPACING.base, paddingVertical: SPACING.sm, borderRadius: RADIUS.md },
  saveBtnText: { color: '#fff', fontWeight: FONT_WEIGHT.semibold, fontSize: FONT_SIZE.sm },
  tagInput: { borderRadius: RADIUS.md, borderWidth: 1, paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm, fontSize: FONT_SIZE.base, marginBottom: SPACING.md },
  colorGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, justifyContent: 'center', paddingVertical: SPACING.sm },
  colorSwatch: { width: 72, height: 72, borderRadius: RADIUS.lg, justifyContent: 'center', alignItems: 'center' },
  colorLabel: { fontSize: FONT_SIZE.xs, textAlign: 'center' },
  moodRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, justifyContent: 'center', paddingVertical: SPACING.sm },
  moodOption: { width: 70, height: 70, borderRadius: RADIUS.lg, justifyContent: 'center', alignItems: 'center', gap: 4 },
  moodOptionEmoji: { fontSize: 26 },
  moodOptionLabel: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium },
  // Templates
  templateGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, justifyContent: 'center', paddingVertical: SPACING.sm },
  templateCard: {
    width: 90, height: 90, borderRadius: RADIUS.lg,
    borderWidth: 1, justifyContent: 'center', alignItems: 'center', gap: 6,
  },
  templateIcon: { fontSize: 28 },
  templateName: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium, textAlign: 'center' },
  // Reminder
  reminderActions: { marginTop: SPACING.md },
=======
  audioNote: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, borderRadius: RADIUS.md, padding: SPACING.md },
  audioLabel: { flex: 1, fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: SPACING.xs,
  },
  toolBtn: { padding: SPACING.sm },
  saveBtn: { paddingHorizontal: SPACING.base, paddingVertical: SPACING.sm, borderRadius: RADIUS.md },
  saveBtnText: { color: '#fff', fontWeight: FONT_WEIGHT.semibold, fontSize: FONT_SIZE.sm },
  tagInput: {
    borderRadius: RADIUS.md, borderWidth: 1,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm,
    fontSize: FONT_SIZE.base,
  },
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
});
