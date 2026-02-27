import React, { memo } from 'react';
import {
  TextInput, View, Text, StyleSheet, ViewStyle, TextInputProps,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW } from '../../theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const Input = memo(({
  label, error, leftIcon, rightIcon, containerStyle, style, ...rest
}: InputProps) => {
  const { colors, isDark } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      )}
      <View style={[
        styles.inputWrapper,
        {
          backgroundColor: colors.surface,
          borderColor: error ? colors.danger : colors.border,
        },
        SHADOW.sm,
      ]}>
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <TextInput
          style={[
            styles.input,
            { color: colors.textPrimary, flex: 1 },
            leftIcon ? styles.withLeftIcon : null,
            style as any,
          ]}
          placeholderTextColor={colors.textTertiary}
          {...rest}
        />
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>
      {error && (
        <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { gap: SPACING.xs },
  label: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
  },
  input: {
    paddingVertical: SPACING.sm + 2,
    fontSize: FONT_SIZE.base,
  },
  withLeftIcon: { paddingLeft: SPACING.xs },
  iconLeft: { marginRight: SPACING.xs },
  iconRight: { marginLeft: SPACING.xs },
  error: { fontSize: FONT_SIZE.xs },
});
