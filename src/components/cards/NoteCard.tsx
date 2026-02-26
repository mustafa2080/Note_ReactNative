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

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  onLongPress: () => void;
  isSelected: boolean;
  isGridView: boolean;
  language?: string;
}

export const NoteCard = memo(({
  note, onPress, onLongPress, isSelected, isGridView, language = 'en',
}: NoteCardProps) => {
  const { colors, isDark } = useTheme();

  const preview = note.content
    ? truncate(stripMarkdown(note.content), isGridView ? 80 : 120)
    : '';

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
  );
});

const styles = StyleSheet.create({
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
});
