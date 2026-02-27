import React, { useMemo } from 'react';
import {
<<<<<<< HEAD
  View, Text, ScrollView, StyleSheet, Dimensions, TouchableOpacity,
=======
  View, Text, ScrollView, StyleSheet, Dimensions,
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useNotesStore } from '../../store/notesStore';
import { useTheme } from '../../hooks/useTheme';
<<<<<<< HEAD
import { useStreak } from '../../hooks/useStreak';
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
import { SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW, COLORS } from '../../theme';

const { width } = Dimensions.get('window');

interface StatCardProps {
  icon: string;
  iconColor: string;
  label: string;
  value: number;
  delay?: number;
}

const StatCard = ({ icon, iconColor, label, value, delay = 0 }: StatCardProps) => {
  const { colors } = useTheme();
  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()} style={[styles.statCard, { backgroundColor: colors.card }, SHADOW.md]}>
      <View style={[styles.statIcon, { backgroundColor: iconColor + '22' }]}>
        <Ionicons name={icon as any} size={22} color={iconColor} />
      </View>
      <Text style={[styles.statValue, { color: colors.textPrimary }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
    </Animated.View>
  );
};

interface TagBarProps {
  tag: string;
  count: number;
  total: number;
  colorIndex: number;
}

const TagBar = ({ tag, count, total, colorIndex }: TagBarProps) => {
  const { colors } = useTheme();
  const color = COLORS.tagColors[colorIndex % COLORS.tagColors.length];
  const pct = total > 0 ? (count / total) * 100 : 0;

  return (
    <View style={styles.tagBarRow}>
      <Text style={[styles.tagName, { color: colors.textPrimary }]} numberOfLines={1}>
        #{tag}
      </Text>
      <View style={[styles.barBg, { backgroundColor: colors.border }]}>
        <View style={[styles.barFill, { width: `${Math.round(pct)}%` as any, backgroundColor: color }]} />
      </View>
      <Text style={[styles.tagCount, { color: colors.textTertiary }]}>{count}</Text>
    </View>
  );
};

function ContentTypeRow({ icon, label, count, color, colors }: {
  icon: string; label: string; count: number; color: string; colors: any;
}) {
  return (
    <View style={styles.ctRow}>
      <View style={[styles.ctIcon, { backgroundColor: color + '22' }]}>
        <Ionicons name={icon as any} size={16} color={color} />
      </View>
      <Text style={[styles.ctLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.ctCount, { color: colors.textPrimary }]}>{count}</Text>
    </View>
  );
}

<<<<<<< HEAD
// ─── Streak Widget ────────────────────────────────────────────────────────────
const MOOD_LABELS: Record<string, { icon: string; color: string }> = {
  happy:   { icon: '😊', color: '#22C55E' },
  excited: { icon: '🤩', color: '#FFB547' },
  neutral: { icon: '😐', color: '#6B7280' },
  anxious: { icon: '😰', color: '#8B5CF6' },
  sad:     { icon: '😢', color: '#3B82F6' },
};
const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const StreakWidget = () => {
  const { colors } = useTheme();
  const streak = useStreak();
  const today = new Date().getDay();
  const dayLabels = Array.from({ length: 7 }, (_, i) => DOW[(today - 6 + i + 7) % 7]);
  const topMood = Object.entries(streak.moodStats).sort((a, b) => b[1] - a[1])[0];

  return (
    <Animated.View entering={FadeInDown.delay(280).springify()} style={[styles.streakCard, { backgroundColor: colors.card }, SHADOW.md]}>
      <View style={styles.streakTopRow}>
        <View style={styles.streakMain}>
          <Text style={[styles.streakNumber, { color: colors.primary }]}>{streak.currentStreak}</Text>
          <View>
            <Text style={[styles.streakTitle, { color: colors.textPrimary }]}>day streak 🔥</Text>
            <Text style={[styles.streakSub, { color: colors.textTertiary }]}>
              {streak.todayWritten ? 'You wrote today!' : 'Write today to keep it going'}
            </Text>
          </View>
        </View>
        <View style={styles.streakMeta}>
          <View style={[styles.metaBadge, { backgroundColor: colors.primary + '18' }]}>
            <Text style={[styles.metaNum, { color: colors.primary }]}>{streak.longestStreak}</Text>
            <Text style={[styles.metaLabel, { color: colors.textTertiary }]}>best</Text>
          </View>
          <View style={[styles.metaBadge, { backgroundColor: colors.primary + '18' }]}>
            <Text style={[styles.metaNum, { color: colors.primary }]}>{streak.totalDays}</Text>
            <Text style={[styles.metaLabel, { color: colors.textTertiary }]}>total days</Text>
          </View>
        </View>
      </View>

      <View style={styles.dotRow}>
        {streak.last7.map((wrote, i) => (
          <View key={i} style={styles.dotCol}>
            <View style={[styles.dot, { backgroundColor: wrote ? colors.primary : colors.border }, i === 6 && wrote && styles.dotToday]} />
            <Text style={[styles.dotLabel, { color: colors.textTertiary }]}>{dayLabels[i]}</Text>
          </View>
        ))}
      </View>

      {topMood && (
        <View style={[styles.moodSummary, { backgroundColor: colors.background }]}>
          <Text style={[styles.moodSummaryLabel, { color: colors.textTertiary }]}>Most frequent mood:</Text>
          <Text style={styles.moodSummaryEmoji}>{MOOD_LABELS[topMood[0]]?.icon ?? '🙂'}</Text>
          <Text style={[styles.moodSummaryName, { color: MOOD_LABELS[topMood[0]]?.color ?? colors.primary }]}>
            {topMood[0]} ({topMood[1]}x)
          </Text>
        </View>
      )}
    </Animated.View>
  );
};

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
export const DashboardScreen = () => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { getDashboardStats, notes } = useNotesStore();

  const stats = getDashboardStats();

  const topTags = useMemo(() => {
    return Object.entries(stats.byTag)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [stats.byTag]);

  const last7Days = useMemo(() => {
    const days: { label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const label = d.toLocaleDateString('en', { weekday: 'short' });
      const count = notes.filter(n => n.createdAt.startsWith(key)).length;
      days.push({ label, count });
    }
    return days;
  }, [notes]);

  const maxCount = Math.max(...last7Days.map(d => d.count), 1);

  const activeNotes = notes.filter(n => !n.isArchived);
  const withImages = notes.filter(n => n.imageUri).length;
  const withAudio = notes.filter(n => n.audioUri).length;
  const withChecklists = notes.filter(n => n.checklistItems && n.checklistItems.length > 0).length;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Animated.View
        entering={FadeInUp.springify()}
        style={[styles.header, { paddingTop: insets.top + SPACING.base, backgroundColor: colors.surface, borderBottomColor: colors.border }]}
      >
        <View>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Dashboard</Text>
          <Text style={[styles.headerSub, { color: colors.textTertiary }]}>Your notes at a glance</Text>
        </View>
        <View style={[styles.brainBadge, { backgroundColor: colors.primary + '18' }]}>
          <Ionicons name="analytics" size={22} color={colors.primary} />
        </View>
      </Animated.View>

      <View style={styles.body}>
        {/* Stats Grid */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Overview</Text>
        <View style={styles.statsGrid}>
          <StatCard icon="document-text" iconColor="#5B67F1" label="Total Notes" value={stats.total} delay={0} />
          <StatCard icon="pin" iconColor="#FFB547" label="Pinned" value={stats.pinned} delay={80} />
          <StatCard icon="archive" iconColor="#22C55E" label="Archived" value={stats.archived} delay={160} />
          <StatCard icon="calendar" iconColor="#EF4444" label="This Month" value={stats.thisMonth} delay={240} />
        </View>

<<<<<<< HEAD
        {/* Streak & Mood Widget */}
        <StreakWidget />

=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
        {/* Activity Chart */}
        <Animated.View entering={FadeInDown.delay(300).springify()} style={[styles.card, { backgroundColor: colors.card }, SHADOW.md]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Activity (Last 7 Days)</Text>
          <View style={styles.barChart}>
            {last7Days.map((day, i) => {
              const barH = Math.max((day.count / maxCount) * 80, day.count > 0 ? 8 : 2);
              return (
                <View key={i} style={styles.barCol}>
                  <Text style={[styles.barValue, { color: colors.textTertiary }]}>
                    {day.count > 0 ? day.count : ''}
                  </Text>
                  <View style={[styles.barTrack, { backgroundColor: colors.border }]}>
                    <View
                      style={[
                        styles.barInner,
                        { height: barH, backgroundColor: day.count > 0 ? colors.primary : colors.border },
                      ]}
                    />
                  </View>
                  <Text style={[styles.barDay, { color: colors.textTertiary }]}>{day.label}</Text>
                </View>
              );
            })}
          </View>
        </Animated.View>

        {/* Tags Distribution */}
        {topTags.length > 0 && (
          <Animated.View entering={FadeInDown.delay(400).springify()} style={[styles.card, { backgroundColor: colors.card }, SHADOW.md]}>
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Tags Distribution</Text>
            <View style={styles.tagBars}>
              {topTags.map(([tag, count], i) => (
                <TagBar key={tag} tag={tag} count={count} total={stats.total} colorIndex={i} />
              ))}
            </View>
          </Animated.View>
        )}

        {/* Content types */}
        <Animated.View entering={FadeInDown.delay(500).springify()} style={[styles.card, { backgroundColor: colors.card }, SHADOW.md]}>
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Content Types</Text>
          <View style={styles.contentTypes}>
            <ContentTypeRow icon="text" label="Text Notes" count={activeNotes.length} color="#5B67F1" colors={colors} />
            <ContentTypeRow icon="image" label="With Images" count={withImages} color="#FFB547" colors={colors} />
            <ContentTypeRow icon="mic" label="Voice Notes" count={withAudio} color="#22C55E" colors={colors} />
            <ContentTypeRow icon="checkbox" label="Checklists" count={withChecklists} color="#8B5CF6" colors={colors} />
          </View>
        </Animated.View>
      </View>
    </ScrollView>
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
  headerSub: { fontSize: FONT_SIZE.sm, marginTop: 2 },
  brainBadge: {
    width: 44, height: 44, borderRadius: RADIUS.full,
    justifyContent: 'center', alignItems: 'center',
  },
  body: { padding: SPACING.base, gap: SPACING.base },
  sectionTitle: { fontSize: FONT_SIZE.md, fontWeight: FONT_WEIGHT.bold, marginBottom: -4 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  statCard: {
    width: (width - SPACING.base * 2 - SPACING.sm) / 2,
    borderRadius: RADIUS.lg,
    padding: SPACING.base,
    alignItems: 'flex-start',
    gap: SPACING.xs,
  },
  statIcon: {
    width: 42, height: 42, borderRadius: RADIUS.md,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  statValue: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.extrabold },
  statLabel: { fontSize: FONT_SIZE.sm },
  card: { borderRadius: RADIUS.lg, padding: SPACING.base, gap: SPACING.md },
  cardTitle: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.bold },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    paddingTop: SPACING.sm,
  },
  barCol: { flex: 1, alignItems: 'center', gap: 4 },
  barValue: { fontSize: 10 },
  barTrack: {
    width: 24, flex: 1, borderRadius: RADIUS.sm,
    justifyContent: 'flex-end', overflow: 'hidden',
  },
  barInner: { width: '100%', borderRadius: RADIUS.sm },
  barDay: { fontSize: 9 },
  tagBars: { gap: SPACING.sm },
  tagBarRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  tagName: { fontSize: FONT_SIZE.sm, width: 70 },
  barBg: { flex: 1, height: 8, borderRadius: RADIUS.full, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: RADIUS.full },
  tagCount: { fontSize: FONT_SIZE.sm, width: 24, textAlign: 'right' },
  contentTypes: { gap: SPACING.sm },
  ctRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  ctIcon: { width: 32, height: 32, borderRadius: RADIUS.md, justifyContent: 'center', alignItems: 'center' },
  ctLabel: { flex: 1, fontSize: FONT_SIZE.sm },
  ctCount: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.bold },
});
