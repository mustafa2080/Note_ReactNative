<<<<<<< HEAD
import { Ionicons } from '@expo/vector-icons';
import React, { memo, useRef } from 'react';
import {
  Animated,
  Image, StyleSheet,
  Text,
  TouchableOpacity, View,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { useTheme } from '../../hooks/useTheme';
import { useNotesStore } from '../../store/notesStore';
import { COLORS, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW, SPACING } from '../../theme';
import { Note } from '../../types';
import { formatDate, stripMarkdown, truncate } from '../../utils';
import { Badge } from '../ui/Badge';
=======
import React, { memo } from 'react';
import {
  TouchableOpacity, View, Text, Image, StyleSheet,
} from 'react-native';
import { Note } from '../../types';
import { useTheme } from '../../hooks/useTheme';
import { Badge } from '../ui/Badge';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW, COLORS } from '../../theme';
import { truncate, formatDate, stripMarkdown } from '../../utils';
import { Ionicons } from '@expo/vector-icons';
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  onLongPress: () => void;
  isSelected: boolean;
  isGridView: boolean;
  language?: string;
}

<<<<<<< HEAD
const MOOD_EMOJI: Record<string, string> = {
  happy: '😊', excited: '🤩', neutral: '😐', anxious: '😰', sad: '😢',
};

export const NoteCard = memo(({
  note, onPress, onLongPress, isSelected, isGridView, language,
}: NoteCardProps) => {
  const { colors, isDark } = useTheme();
  const { togglePin, toggleArchive, toggleFavorite, deleteNote } = useNotesStore();
  const swipeableRef = useRef<Swipeable>(null);

  const closeSwipeable = () => swipeableRef.current?.close();

  // Resolve note background color
  const noteColorEntry = COLORS.noteColors.find(c => c.key === (note.noteColor ?? 'none'));
  const noteBg = noteColorEntry
    ? (isDark ? noteColorEntry.dark : noteColorEntry.light)
    : 'transparent';
  const cardBg = noteBg === 'transparent' ? colors.card : noteBg;
=======
export const NoteCard = memo(({
  note, onPress, onLongPress, isSelected, isGridView, language = 'en',
}: NoteCardProps) => {
  const { colors, isDark } = useTheme();
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

  const preview = note.content
    ? truncate(stripMarkdown(note.content), isGridView ? 80 : 120)
    : '';

<<<<<<< HEAD
  // ── Left swipe actions (Pin + Favorite) ────────────────────────────────────
  const renderLeftActions = (
    _progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    const scale = dragX.interpolate({
      inputRange: [0, 80],
      outputRange: [0.7, 1],
      extrapolate: 'clamp',
    });
    return (
      <View style={styles.leftActions}>
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            style={[styles.swipeAction, { backgroundColor: note.isPinned ? '#F59E0B' : COLORS.primary }]}
            onPress={() => { togglePin(note.id); closeSwipeable(); }}
          >
            <Ionicons name={note.isPinned ? 'pin' : 'pin-outline'} size={20} color="#fff" />
            <Text style={styles.swipeActionText}>{note.isPinned ? 'Unpin' : 'Pin'}</Text>
          </TouchableOpacity>
        </Animated.View>
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            style={[styles.swipeAction, { backgroundColor: note.isFavorite ? '#EF4444' : '#EC4899' }]}
            onPress={() => { toggleFavorite(note.id); closeSwipeable(); }}
          >
            <Ionicons name={note.isFavorite ? 'heart' : 'heart-outline'} size={20} color="#fff" />
            <Text style={styles.swipeActionText}>{note.isFavorite ? 'Unfav' : 'Fav'}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  };

  // ── Right swipe actions (Archive + Delete) ─────────────────────────────────
  const renderRightActions = (
    _progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    const scale = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [1, 0.7],
      extrapolate: 'clamp',
    });
    return (
      <View style={styles.rightActions}>
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            style={[styles.swipeAction, { backgroundColor: note.isArchived ? '#6B7280' : '#F59E0B' }]}
            onPress={() => { toggleArchive(note.id); closeSwipeable(); }}
          >
            <Ionicons name={note.isArchived ? 'arrow-undo-outline' : 'archive-outline'} size={20} color="#fff" />
            <Text style={styles.swipeActionText}>{note.isArchived ? 'Unarchive' : 'Archive'}</Text>
          </TouchableOpacity>
        </Animated.View>
        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            style={[styles.swipeAction, { backgroundColor: '#EF4444' }]}
            onPress={() => { deleteNote(note.id); closeSwipeable(); }}
          >
            <Ionicons name="trash-outline" size={20} color="#fff" />
            <Text style={styles.swipeActionText}>Delete</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  };

  return (
    <Swipeable
      ref={swipeableRef}
      renderLeftActions={renderLeftActions}
      renderRightActions={renderRightActions}
      friction={2}
      leftThreshold={60}
      rightThreshold={60}
      overshootLeft={false}
      overshootRight={false}
    >
      <TouchableOpacity
        onPress={onPress}
        onLongPress={onLongPress}
        activeOpacity={0.75}
        style={[
          styles.card,
          isGridView ? styles.gridCard : styles.listCard,
          { backgroundColor: cardBg },
          SHADOW.sm,
          isSelected && { borderColor: colors.primary, borderWidth: 2 },
        ]}
      >
        {isSelected && (
          <View style={[styles.checkBadge, { backgroundColor: colors.primary }]}>
            <Ionicons name="checkmark" size={12} color="#fff" />
          </View>
        )}

        {/* Favorite indicator */}
        {note.isFavorite && !isSelected && (
          <View style={[styles.favBadge]}>
            <Ionicons name="heart" size={12} color="#EC4899" />
          </View>
        )}

        {note.imageUri && (
          <Image
            source={{ uri: note.imageUri }}
            style={[styles.image, isGridView ? styles.gridImage : styles.listImage]}
            resizeMode="cover"
          />
        )}

        <View style={styles.body}>
          <View style={styles.titleRow}>
            {note.isPinned && (
              <Ionicons name="pin" size={12} color={colors.primary} style={styles.pinIcon} />
            )}
            {note.isLocked && (
              <Ionicons name="lock-closed" size={12} color={colors.textTertiary} style={styles.pinIcon} />
            )}
            {note.reminderDate && (
              <Ionicons name="alarm-outline" size={12} color={colors.warning ?? '#F59E0B'} style={styles.pinIcon} />
            )}
            <Text
              style={[styles.title, { color: note.title ? colors.textPrimary : colors.textTertiary }]}
              numberOfLines={1}
            >
              {note.title || 'Untitled'}
            </Text>
            {note.mood && (
              <Text style={styles.moodEmoji}>{MOOD_EMOJI[note.mood]}</Text>
            )}
          </View>

          {preview ? (
            <Text style={[styles.preview, { color: colors.textSecondary }]} numberOfLines={isGridView ? 3 : 2}>
              {preview}
            </Text>
          ) : note.checklistItems && note.checklistItems.length > 0 ? (
            <Text style={[styles.preview, { color: colors.textSecondary }]}>
              {'☑ ' + note.checklistItems.filter(i => i.checked).length + '/' + note.checklistItems.length + ' items'}
            </Text>
          ) : null}

          {note.tags.length > 0 && (
            <View style={styles.tags}>
              {note.tags.slice(0, isGridView ? 2 : 3).map((tag, i) => (
                <Badge
                  key={tag}
                  label={'#' + tag}
                  color={COLORS.tagColors[i % COLORS.tagColors.length]}
                  size="sm"
                />
              ))}
            </View>
          )}

          <View style={styles.footer}>
            <Text style={[styles.date, { color: colors.textTertiary }]}>
              {formatDate(note.updatedAt, language)}
            </Text>
            <View style={styles.indicators}>
              {note.audioUri && <Ionicons name="mic-outline" size={12} color={colors.textTertiary} />}
              {note.imageUri && <Ionicons name="image-outline" size={12} color={colors.textTertiary} />}
              {note.isArchived && <Ionicons name="archive-outline" size={12} color={colors.textTertiary} />}
              {note.isFavorite && <Ionicons name="heart" size={12} color="#EC4899" />}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Swipeable>
=======
  const cardStyle = isGridView
    ? [styles.cardGrid, { backgroundColor: colors.card }]
    : [styles.cardList, { backgroundColor: colors.card }];

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.8}
      style={[
        ...cardStyle,
        SHADOW.md,
        isSelected && { borderColor: colors.primary, borderWidth: 2 },
      ]}
    >
      {isSelected && (
        <View style={[styles.selectedBadge, { backgroundColor: colors.primary }]}>
          <Ionicons name="checkmark" size={12} color="#fff" />
        </View>
      )}

      {note.imageUri && (
        <Image source={{ uri: note.imageUri }} style={isGridView ? styles.imageGrid : styles.imageList} />
      )}

      <View style={styles.content}>
        {note.isPinned && (
          <Ionicons name="pin" size={12} color={colors.primary} style={styles.pinIcon} />
        )}

        {note.title ? (
          <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={2}>
            {note.title}
          </Text>
        ) : null}

        {preview ? (
          <Text style={[styles.preview, { color: colors.textSecondary }]} numberOfLines={isGridView ? 3 : 2}>
            {preview}
          </Text>
        ) : null}

        {note.checklistItems && note.checklistItems.length > 0 && (
          <View style={styles.checklist}>
            {note.checklistItems.slice(0, 2).map(item => (
              <View key={item.id} style={styles.checklistItem}>
                <Ionicons
                  name={item.checked ? 'checkbox' : 'square-outline'}
                  size={13}
                  color={item.checked ? colors.success : colors.textTertiary}
                />
                <Text
                  style={[
                    styles.checklistText,
                    { color: colors.textSecondary },
                    item.checked && styles.checkedText,
                  ]}
                  numberOfLines={1}
                >
                  {item.text}
                </Text>
              </View>
            ))}
          </View>
        )}

        {note.audioUri && (
          <View style={styles.audioIndicator}>
            <Ionicons name="mic" size={12} color={colors.primary} />
            <Text style={[styles.audioText, { color: colors.primary }]}>Voice note</Text>
          </View>
        )}

        {note.tags.length > 0 && (
          <View style={styles.tags}>
            {note.tags.slice(0, isGridView ? 2 : 3).map((tag, i) => (
              <Badge key={tag} label={tag} color={COLORS.tagColors[i % COLORS.tagColors.length]} size="sm" />
            ))}
          </View>
        )}

        <Text style={[styles.date, { color: colors.textTertiary }]}>
          {formatDate(note.updatedAt, language)}
        </Text>
      </View>
    </TouchableOpacity>
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  );
});

const styles = StyleSheet.create({
<<<<<<< HEAD
  card: { borderRadius: RADIUS.lg, overflow: 'hidden' },
  listCard: { marginHorizontal: SPACING.sm, marginVertical: SPACING.xs },
  gridCard: { flex: 1, margin: SPACING.xs },
  checkBadge: {
    position: 'absolute', top: SPACING.xs, right: SPACING.xs,
    width: 20, height: 20, borderRadius: RADIUS.full,
    justifyContent: 'center', alignItems: 'center', zIndex: 1,
  },
  favBadge: {
    position: 'absolute', top: SPACING.xs, right: SPACING.xs,
    width: 20, height: 20, borderRadius: RADIUS.full,
    justifyContent: 'center', alignItems: 'center', zIndex: 1,
    backgroundColor: 'rgba(236,72,153,0.12)',
  },
  image: { width: '100%' },
  listImage: { height: 140 },
  gridImage: { height: 100 },
  body: { padding: SPACING.md, gap: SPACING.xs },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  pinIcon: { marginRight: 2 },
  title: { flex: 1, fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.semibold },
  moodEmoji: { fontSize: 14 },
  preview: { fontSize: FONT_SIZE.sm, lineHeight: 18 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 2 },
  date: { fontSize: FONT_SIZE.xs },
  indicators: { flexDirection: 'row', gap: 4 },
  // Swipe actions
  leftActions: { flexDirection: 'row', alignItems: 'center' },
  rightActions: { flexDirection: 'row', alignItems: 'center' },
  swipeAction: {
    justifyContent: 'center', alignItems: 'center',
    width: 70, height: '100%',
    gap: 4,
  },
  swipeActionText: { color: '#fff', fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium },
=======
  cardList: {
    borderRadius: RADIUS.lg,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  cardGrid: {
    borderRadius: RADIUS.lg,
    margin: SPACING.xs,
    flex: 1,
    overflow: 'hidden',
  },
  imageList: {
    width: 80,
    height: '100%',
  },
  imageGrid: {
    width: '100%',
    height: 100,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  selectedBadge: {
    position: 'absolute',
    top: SPACING.xs,
    right: SPACING.xs,
    width: 20,
    height: 20,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  pinIcon: { marginBottom: 2 },
  title: {
    fontSize: FONT_SIZE.base,
    fontWeight: FONT_WEIGHT.semibold,
    lineHeight: 22,
  },
  preview: {
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  checklist: { gap: 3 },
  checklistItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  checklistText: { fontSize: FONT_SIZE.sm, flex: 1 },
  checkedText: { textDecorationLine: 'line-through', opacity: 0.6 },
  audioIndicator: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  audioText: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  date: { fontSize: FONT_SIZE.xs, marginTop: 2 },
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
});
