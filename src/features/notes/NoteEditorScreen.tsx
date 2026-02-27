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

export const NoteEditorScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();

  const { notes, createNote, updateNote, deleteNote, settings } = useNotesStore();
  const existingNote = id && id !== 'new' ? notes.find(n => n.id === id) : null;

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

  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const autoSave = useCallback((updates: Partial<Note>) => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(async () => {
      if (noteId) {
        await updateNote(noteId, updates);
      }
    }, 800);
  }, [noteId, updateNote]);

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, []);

  const handleSave = async () => {
    if (!title.trim() && !content.trim() && checklistItems.length === 0) {
      router.back();
      return;
    }
    setIsSaving(true);
    try {
      const data = { title, content, tags, imageUri, audioUri, isPinned, checklistItems, summary };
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

  const startRecording = async () => {
    try {
      const permission = await AudioModule.requestRecordingPermissionsAsync();
      if (!permission.granted) {
        Alert.alert('Permission required', 'Microphone access is needed to record audio.');
        return;
      }
      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();
      setIsRecording(true);
    } catch (e) {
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
    } catch (e) {
      setIsRecording(false);
    }
  };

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

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.xs, backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={handleSave} disabled={isSaving} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={colors.primary} />
          {isSaving && <ActivityIndicator size="small" color={colors.primary} />}
        </TouchableOpacity>
        <View style={styles.spacer} />
        <TouchableOpacity onPress={() => { setIsPinned(!isPinned); autoSave({ isPinned: !isPinned }); }}>
          <Ionicons name={isPinned ? 'pin' : 'pin-outline'} size={22} color={isPinned ? colors.primary : colors.textSecondary} />
        </TouchableOpacity>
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

        {/* Audio */}
        {audioUri && (
          <View style={[styles.audioNote, { backgroundColor: colors.primary + '15' }]}>
            <Ionicons name="mic" size={20} color={colors.primary} />
            <Text style={[styles.audioLabel, { color: colors.primary }]}>Voice note recorded</Text>
            <TouchableOpacity onPress={() => { setAudioUri(undefined); autoSave({ audioUri: undefined }); }}>
              <Ionicons name="close" size={18} color={colors.primary} />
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
      <View style={[styles.toolbar, { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: insets.bottom + SPACING.xs }]}>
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
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: SPACING.md,
  },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  spacer: { flex: 1 },
  scroll: { flex: 1 },
  content: { padding: SPACING.base, gap: SPACING.sm },
  titleInput: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.bold, lineHeight: 36 },
  dateText: { fontSize: FONT_SIZE.xs },
  summaryBox: { borderRadius: RADIUS.lg, borderWidth: 1, padding: SPACING.md, gap: SPACING.xs },
  summaryHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  summaryLabel: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.semibold, flex: 1 },
  closeBtn: { marginLeft: 'auto' },
  summaryText: { fontSize: FONT_SIZE.sm, lineHeight: 20 },
  imageContainer: { borderRadius: RADIUS.lg, overflow: 'hidden', position: 'relative' },
  noteImage: { width: '100%', height: 200 },
  removeImage: {
    position: 'absolute', top: SPACING.xs, right: SPACING.xs,
    backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: RADIUS.full,
  },
  contentInput: { fontSize: FONT_SIZE.base, lineHeight: 26, minHeight: 200 },
  checklist: { gap: SPACING.xs },
  checklistItem: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  checklistInput: { flex: 1, fontSize: FONT_SIZE.base, paddingVertical: SPACING.xs },
  checkedText: { textDecorationLine: 'line-through', opacity: 0.5 },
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
});
