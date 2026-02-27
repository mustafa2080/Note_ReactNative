import React, { useState, useMemo } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp, SlideInRight, SlideInLeft } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useNotesStore } from '../../store/notesStore';
import { useTheme } from '../../hooks/useTheme';
import { SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW, COLORS } from '../../theme';
import { NoteCard } from '../../components/cards/NoteCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Note } from '../../types';
import { getDaysInMonth, getFirstDayOfMonth } from '../../utils';

const { width } = Dimensions.get('window');
const DAY_SIZE = Math.floor((width - SPACING.base * 2 - SPACING.xs * 6) / 7);
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const CalendarScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { notes, settings } = useNotesStore();

  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(today.toISOString().split('T')[0]);

  const notesByDate = useMemo(() => {
    const map: Record<string, Note[]> = {};
    notes.forEach(note => {
      const key = note.createdAt.split('T')[0];
      if (!map[key]) map[key] = [];
      map[key].push(note);
    });
    return map;
  }, [notes]);

  const selectedNotes = useMemo(() => notesByDate[selectedDate] ?? [], [notesByDate, selectedDate]);

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const calendarCells: (number | null)[] = useMemo(() => {
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [year, month, daysInMonth, firstDay]);

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  };

  const formatDateKey = (day: number) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const isToday = (day: number) => {
    return formatDateKey(day) === today.toISOString().split('T')[0];
  };

  const isSelected = (day: number) => formatDateKey(day) === selectedDate;

  const handleDayPress = (day: number) => {
    setSelectedDate(formatDateKey(day));
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <Animated.View
        entering={FadeInUp.springify()}
        style={[styles.header, { paddingTop: insets.top + SPACING.base, backgroundColor: colors.surface, borderBottomColor: colors.border }]}
      >
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Calendar</Text>
        <TouchableOpacity onPress={() => {
          setYear(today.getFullYear());
          setMonth(today.getMonth());
          setSelectedDate(today.toISOString().split('T')[0]);
        }}>
          <Text style={[styles.todayBtn, { color: colors.primary }]}>Today</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(50).springify()} style={[styles.calendarCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {/* Month nav */}
        <View style={styles.monthNav}>
          <TouchableOpacity onPress={prevMonth} style={[styles.navBtn, { backgroundColor: colors.card }]}>
            <Ionicons name="chevron-back" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
          <Text style={[styles.monthLabel, { color: colors.textPrimary }]}>
            {MONTHS[month]} {year}
          </Text>
          <TouchableOpacity onPress={nextMonth} style={[styles.navBtn, { backgroundColor: colors.card }]}>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Day headers */}
        <View style={styles.dayHeaders}>
          {DAYS.map(d => (
            <Text key={d} style={[styles.dayHeader, { color: colors.textTertiary, width: DAY_SIZE }]}>{d}</Text>
          ))}
        </View>

        {/* Calendar grid */}
        <View style={styles.grid}>
          {calendarCells.map((day, i) => {
            if (!day) return <View key={`empty-${i}`} style={{ width: DAY_SIZE, height: DAY_SIZE }} />;

            const dateKey = formatDateKey(day);
            const hasNotes = !!notesByDate[dateKey]?.length;
            const noteCount = notesByDate[dateKey]?.length ?? 0;
            const todayDay = isToday(day);
            const selDay = isSelected(day);

            return (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayCell,
                  { width: DAY_SIZE, height: DAY_SIZE },
                  selDay && { backgroundColor: colors.primary, borderRadius: RADIUS.md },
                  !selDay && todayDay && { borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: colors.primary },
                ]}
                onPress={() => handleDayPress(day)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.dayNum,
                  { color: selDay ? '#fff' : todayDay ? colors.primary : colors.textPrimary },
                  selDay && { fontWeight: FONT_WEIGHT.bold },
                ]}>
                  {day}
                </Text>
                {hasNotes && (
                  <View style={styles.dotsRow}>
                    {Array.from({ length: Math.min(noteCount, 3) }).map((_, di) => (
                      <View
                        key={di}
                        style={[styles.dot, { backgroundColor: selDay ? 'rgba(255,255,255,0.8)' : colors.primary }]}
                      />
                    ))}
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </Animated.View>

      {/* Selected day notes */}
      <View style={styles.notesSection}>
        <View style={styles.notesSectionHeader}>
          <Text style={[styles.notesSectionTitle, { color: colors.textPrimary }]}>
            {selectedDate === today.toISOString().split('T')[0]
              ? "Today's Notes"
              : `Notes on ${new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`}
          </Text>
          <View style={[styles.countBadge, { backgroundColor: colors.primary + '20' }]}>
            <Text style={[styles.countText, { color: colors.primary }]}>{selectedNotes.length}</Text>
          </View>
        </View>

        {selectedNotes.length === 0 ? (
          <EmptyState
            icon="calendar-outline"
            title="No notes this day"
            description="Notes created on this date will appear here"
          />
        ) : (
          <FlatList
            data={selectedNotes}
            keyExtractor={n => n.id}
            renderItem={({ item }) => (
              <NoteCard
                note={item}
                onPress={() => router.push(`/note/${item.id}` as any)}
                onLongPress={() => {}}
                isSelected={false}
                isGridView={false}
                language={settings.language}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.extrabold },
  todayBtn: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.semibold },
  calendarCard: {
    margin: SPACING.base,
    borderRadius: RADIUS.xl,
    padding: SPACING.base,
    borderWidth: StyleSheet.hairlineWidth,
    ...SHADOW.md,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.base,
  },
  navBtn: {
    width: 34, height: 34, borderRadius: RADIUS.md,
    justifyContent: 'center', alignItems: 'center',
  },
  monthLabel: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold },
  dayHeaders: { flexDirection: 'row', marginBottom: SPACING.xs },
  dayHeader: { textAlign: 'center', fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.medium },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs / 2 },
  dayCell: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },
  dayNum: { fontSize: FONT_SIZE.sm },
  dotsRow: { flexDirection: 'row', gap: 2 },
  dot: { width: 4, height: 4, borderRadius: 2 },
  notesSection: { flex: 1, paddingHorizontal: 0 },
  notesSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.sm,
  },
  notesSectionTitle: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.bold, flex: 1 },
  countBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
    minWidth: 28,
    alignItems: 'center',
  },
  countText: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.bold },
});
