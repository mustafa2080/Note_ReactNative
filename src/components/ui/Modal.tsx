import React, { memo } from 'react';
import {
  Modal as RNModal, View, Text, Pressable, StyleSheet, ViewStyle,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { RADIUS, SPACING, FONT_SIZE, FONT_WEIGHT, SHADOW } from '../../theme';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  containerStyle?: ViewStyle;
}

export const Modal = memo(({ visible, onClose, title, children, containerStyle }: ModalProps) => {
  const { colors } = useTheme();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[
            styles.container,
            { backgroundColor: colors.card },
            SHADOW.lg,
            containerStyle,
          ]}
          onPress={() => {}}
        >
          {title && (
            <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
          )}
          {children}
        </Pressable>
      </Pressable>
    </RNModal>
  );
});

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  container: {
    width: '100%',
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
  },
});
