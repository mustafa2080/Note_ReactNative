import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW } from '../../theme';

interface BadgeProps {
  label: string;
  color?: string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const Badge = memo(({ label, color, size = 'md', style }: BadgeProps) => {
  const { colors } = useTheme();
  const bgColor = color ?? colors.primary;

  return (
    <View style={[
      styles.badge,
      { backgroundColor: bgColor + '20', borderColor: bgColor + '40' },
      size === 'sm' && styles.sm,
      style,
    ]}>
      <Text style={[
        styles.text,
        { color: bgColor },
        size === 'sm' && styles.smText,
      ]}>
        {label}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  sm: { paddingHorizontal: SPACING.xs + 2, paddingVertical: 2 },
  text: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  smText: { fontSize: FONT_SIZE.xs },
});
