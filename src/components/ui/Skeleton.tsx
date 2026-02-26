import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { BORDER_RADIUS, SPACING } from '../../theme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: object;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius = BORDER_RADIUS.sm,
  style,
}) => {
  const { isDark, colors } = useTheme();
  const shimmer = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 1, duration: 1000, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0, duration: 1000, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, []);

  const opacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.8],
  });

  const baseColor = isDark ? '#2E2E3D' : '#E5E7EB';

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: baseColor,
          opacity,
        },
        style,
      ]}
    />
  );
};

export const NoteCardSkeleton: React.FC = () => {
  const { isDark, colors } = useTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card },
      ]}
    >
      <Skeleton width="60%" height={18} borderRadius={8} style={{ marginBottom: SPACING.sm }} />
      <Skeleton width="100%" height={12} borderRadius={6} style={{ marginBottom: SPACING.xs }} />
      <Skeleton width="80%" height={12} borderRadius={6} style={{ marginBottom: SPACING.xs }} />
      <Skeleton width="40%" height={12} borderRadius={6} style={{ marginBottom: SPACING.md }} />
      <View style={styles.tagRow}>
        <Skeleton width={50} height={22} borderRadius={11} />
        <Skeleton width={60} height={22} borderRadius={11} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.base,
    margin: SPACING.sm,
    flex: 1,
  },
  tagRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
});
