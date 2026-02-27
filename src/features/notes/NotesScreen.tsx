<<<<<<< HEAD
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl, ScrollView,
  StyleSheet,
  Text,
  TextInput, TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NoteCard } from '../../components/cards/NoteCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { FAB } from '../../components/ui/FAB';
import { SkeletonLoader } from '../../components/ui/SkeletonLoader';
import { useTheme } from '../../hooks/useTheme';
import { useNotesStore } from '../../store/notesStore';
import { COLORS, FONT_SIZE, FONT_WEIGHT, RADIUS, SPACING } from '../../theme';
import { Note } from '../../types';
import { debounce } from '../../utils';

type FilterTab = 'all' | 'pinned' | 'archived' | 'favorites';
=======
import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  View, FlatList, StyleSheet, TextInput, TouchableOpacity,
  Text, RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, Layout } from 'react-native-reanimated';
import { useNotesStore } from '../../store/notesStore';
import { useTheme } from '../../hooks/useTheme';
import { NoteCard } from '../../components/cards/NoteCard';
import { FAB } from '../../components/ui/FAB';
import { EmptyState } from '../../components/ui/EmptyState';
import { SkeletonLoader } from '../../components/ui/SkeletonLoader';
import { Note } from '../../types';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../../theme';
import { debounce } from '../../utils';

type FilterTab = 'all' | 'pinned' | 'archived';
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

export const NotesScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const {
    notes, isLoading, viewMode, selectedNoteIds,
    searchNotes, toggleSelectNote, clearSelection, setViewMode,
    loadNotes, deleteNotes, settings,
  } = useNotesStore();

  const [searchText, setSearchText] = useState('');
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
<<<<<<< HEAD
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  const [refreshing, setRefreshing] = useState(false);

  const debouncedSearch = useCallback(debounce(searchNotes, 300), []);

  const handleSearch = (text: string) => {
    setSearchText(text);
    debouncedSearch(text);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadNotes();
    setRefreshing(false);
  };

  const filteredNotes = useMemo(() => {
    let result = notes;
    if (filterTab === 'pinned') result = result.filter(n => n.isPinned && !n.isArchived);
    else if (filterTab === 'archived') result = result.filter(n => n.isArchived);
<<<<<<< HEAD
    else if (filterTab === 'favorites') result = result.filter(n => n.isFavorite && !n.isArchived);
    else result = result.filter(n => !n.isArchived);
    if (selectedTag) result = result.filter(n => n.tags.includes(selectedTag));
    return result;
  }, [notes, filterTab, selectedTag]);

  // Collect all unique tags from non-archived notes
  const availableTags = useMemo(() => {
    const tagSet = new Set<string>();
    notes.filter(n => !n.isArchived).forEach(n => n.tags.forEach(t => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [notes]);
=======
    else result = result.filter(n => !n.isArchived);
    return result;
  }, [notes, filterTab]);
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

  const isSelecting = selectedNoteIds.length > 0;

  const handleNotePress = (note: Note) => {
    if (isSelecting) {
      toggleSelectNote(note.id);
    } else {
      router.push(`/note/${note.id}` as any);
    }
  };

  const numColumns = viewMode === 'grid' ? 2 : 1;

  const renderNote = useCallback(({ item }: { item: Note }) => (
    <Animated.View entering={FadeInDown} layout={Layout.springify()}>
      <NoteCard
        note={item}
        onPress={() => handleNotePress(item)}
        onLongPress={() => toggleSelectNote(item.id)}
        isSelected={selectedNoteIds.includes(item.id)}
        isGridView={viewMode === 'grid'}
        language={settings.language}
      />
    </Animated.View>
  ), [selectedNoteIds, viewMode, settings.language, isSelecting]);

  const keyExtractor = (item: Note) => item.id;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + SPACING.sm, backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        {isSelecting ? (
          <View style={styles.selectionHeader}>
            <TouchableOpacity onPress={clearSelection}>
              <Ionicons name="close" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
            <Text style={[styles.selectionCount, { color: colors.textPrimary }]}>
              {selectedNoteIds.length} selected
            </Text>
            <TouchableOpacity onPress={() => { deleteNotes(selectedNoteIds); clearSelection(); }}>
              <Ionicons name="trash-outline" size={22} color={colors.danger} />
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.titleRow}>
              <Text style={[styles.appTitle, { color: colors.textPrimary }]}>MemoMaster</Text>
              <Text style={[styles.proTag, { color: colors.primary }]}>PRO</Text>
              <View style={styles.spacer} />
              <TouchableOpacity
                onPress={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                style={[styles.iconBtn, { backgroundColor: colors.card }]}
              >
                <Ionicons name={viewMode === 'list' ? 'grid-outline' : 'list-outline'} size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={[styles.searchBar, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="search-outline" size={18} color={colors.textTertiary} />
              <TextInput
                style={[styles.searchInput, { color: colors.textPrimary }]}
                placeholder="Search notes..."
                placeholderTextColor={colors.textTertiary}
                value={searchText}
                onChangeText={handleSearch}
              />
              {searchText.length > 0 && (
                <TouchableOpacity onPress={() => handleSearch('')}>
                  <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.tabs}>
<<<<<<< HEAD
              {([
                { key: 'all', label: 'All' },
                { key: 'pinned', label: '📌 Pinned' },
                { key: 'favorites', label: '❤️ Favorites' },
                { key: 'archived', label: '📦 Archived' },
              ] as { key: FilterTab; label: string }[]).map(({ key, label }) => (
                <TouchableOpacity
                  key={key}
                  onPress={() => setFilterTab(key)}
                  style={[styles.tab, filterTab === key && { backgroundColor: colors.primary }]}
                >
                  <Text style={[styles.tabText, { color: filterTab === key ? '#fff' : colors.textSecondary }]}>
                    {label}
=======
              {(['all', 'pinned', 'archived'] as FilterTab[]).map(tab => (
                <TouchableOpacity
                  key={tab}
                  onPress={() => setFilterTab(tab)}
                  style={[styles.tab, filterTab === tab && { backgroundColor: colors.primary }]}
                >
                  <Text style={[styles.tabText, { color: filterTab === tab ? '#fff' : colors.textSecondary }]}>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
<<<<<<< HEAD

            {availableTags.length > 0 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tagChipsScroll}
                contentContainerStyle={styles.tagChipsContent}
              >
                {availableTags.map((tag, i) => {
                  const isActive = selectedTag === tag;
                  const chipColor = COLORS.tagColors[i % COLORS.tagColors.length];
                  return (
                    <TouchableOpacity
                      key={tag}
                      onPress={() => setSelectedTag(isActive ? null : tag)}
                      style={[
                        styles.tagChip,
                        {
                          backgroundColor: isActive ? chipColor : chipColor + '22',
                          borderColor: chipColor,
                          borderWidth: 1,
                        },
                      ]}
                    >
                      <Text style={[styles.tagChipText, { color: isActive ? '#fff' : chipColor }]}>
                        #{tag}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
          </>
        )}
      </View>

      {isLoading ? (
        <SkeletonLoader />
      ) : filteredNotes.length === 0 ? (
        <EmptyState
<<<<<<< HEAD
          icon={filterTab === 'archived' ? 'archive-outline' : filterTab === 'favorites' ? 'heart-outline' : 'document-text-outline'}
          title={
            searchText ? 'No notes found' :
              filterTab === 'archived' ? 'No archived notes' :
                filterTab === 'pinned' ? 'No pinned notes' :
                  filterTab === 'favorites' ? 'No favorite notes' :
                    'No notes yet'
          }
          description={searchText ? 'Try different keywords' : filterTab === 'all' ? 'Tap + to create your first note' : filterTab === 'favorites' ? 'Swipe right on a note to add to favorites' : undefined}
=======
          icon={filterTab === 'archived' ? 'archive-outline' : 'document-text-outline'}
          title={searchText ? 'No notes found' : filterTab === 'archived' ? 'No archived notes' : filterTab === 'pinned' ? 'No pinned notes' : 'No notes yet'}
          description={searchText ? 'Try different keywords' : filterTab === 'all' ? 'Tap + to create your first note' : undefined}
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        />
      ) : (
        <FlatList
          data={filteredNotes}
          renderItem={renderNote}
          keyExtractor={keyExtractor}
          key={viewMode}
          numColumns={numColumns}
          contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 80 }]}
          columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={colors.primary} colors={[colors.primary]} />}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews
          initialNumToRender={12}
          maxToRenderPerBatch={12}
          windowSize={5}
        />
      )}

      {!isSelecting && (
        <FAB onPress={() => router.push('/note/new' as any)} style={{ bottom: insets.bottom + 20 }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: SPACING.base, paddingBottom: SPACING.sm, borderBottomWidth: StyleSheet.hairlineWidth, gap: SPACING.sm },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  appTitle: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.extrabold },
  proTag: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.bold, letterSpacing: 1 },
  spacer: { flex: 1 },
  iconBtn: { width: 38, height: 38, borderRadius: RADIUS.full, justifyContent: 'center', alignItems: 'center' },
  searchBar: { flexDirection: 'row', alignItems: 'center', borderRadius: RADIUS.lg, paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs + 2, borderWidth: 1, gap: SPACING.xs },
  searchInput: { flex: 1, fontSize: FONT_SIZE.base, paddingVertical: 4 },
  tabs: { flexDirection: 'row', gap: SPACING.xs },
  tab: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADIUS.full },
  tabText: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
<<<<<<< HEAD
  tagChipsScroll: { marginTop: -SPACING.xs },
  tagChipsContent: { paddingHorizontal: 2, gap: SPACING.xs, flexDirection: 'row', alignItems: 'center' },
  tagChip: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs - 2, borderRadius: RADIUS.full },
  tagChipText: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
  selectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: SPACING.xs },
  selectionCount: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.semibold },
  list: { padding: SPACING.xs },
  gridRow: { paddingHorizontal: SPACING.sm },
});
