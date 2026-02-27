import React, { memo } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../../theme';

interface AppHeaderProps {
  title: string;
  leftAction?: { icon: React.ReactNode; onPress: () => void };
  rightActions?: Array<{ icon: React.ReactNode; onPress: () => void; key: string }>;
  subtitle?: string;
}

export const AppHeader = memo(({ title, leftAction, rightActions, subtitle }: AppHeaderProps) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.left}>
        {leftAction && (
          <TouchableOpacity onPress={leftAction.onPress} style={styles.iconBtn} activeOpacity={0.7}>
            {leftAction.icon}
          </TouchableOpacity>
        )}
        <View>
          <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.subtitle, { color: colors.textTertiary }]}>{subtitle}</Text>
          )}
        </View>
      </View>
      {rightActions && rightActions.length > 0 && (
        <View style={styles.right}>
          {rightActions.map(action => (
            <TouchableOpacity key={action.key} onPress={action.onPress} style={styles.iconBtn} activeOpacity={0.7}>
              {action.icon}
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.base,
    paddingVertical: SPACING.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: SPACING.sm,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, flex: 1 },
  right: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  iconBtn: {
    width: 40, height: 40,
    borderRadius: RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold },
  subtitle: { fontSize: FONT_SIZE.xs },
});
