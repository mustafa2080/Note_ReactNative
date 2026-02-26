import React, { memo } from 'react';
import {
  TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW } from '../../theme';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button = memo(({
  label, onPress, variant = 'primary', size = 'md',
  loading, disabled, fullWidth, icon, style, textStyle,
}: ButtonProps) => {
  const { colors } = useTheme();

  const sizeStyles = {
    sm: { paddingVertical: SPACING.xs, paddingHorizontal: SPACING.md, borderRadius: RADIUS.md },
    md: { paddingVertical: SPACING.sm + 2, paddingHorizontal: SPACING.base, borderRadius: RADIUS.md },
    lg: { paddingVertical: SPACING.md, paddingHorizontal: SPACING.lg, borderRadius: RADIUS.lg },
  }[size];

  const fontSizes = { sm: FONT_SIZE.sm, md: FONT_SIZE.base, lg: FONT_SIZE.md }[size];

  const variantStyles: ViewStyle = {
    primary: { backgroundColor: colors.primary, ...SHADOW.sm },
    secondary: { backgroundColor: colors.secondary, ...SHADOW.sm },
    outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary },
    danger: { backgroundColor: colors.danger, ...SHADOW.sm },
    ghost: { backgroundColor: 'transparent' },
  }[variant] as ViewStyle;

  const textColors = {
    primary: '#FFFFFF', secondary: '#FFFFFF', outline: colors.primary,
    danger: '#FFFFFF', ghost: colors.textSecondary,
  }[variant];

  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[
        styles.base, sizeStyles, variantStyles,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColors} />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { color: textColors, fontSize: fontSizes }, textStyle]}>
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  fullWidth: { width: '100%' },
  disabled: { opacity: 0.5 },
  text: { fontWeight: FONT_WEIGHT.semibold },
});
