import React, { memo } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { RADIUS, SPACING } from '../../theme';

export const SkeletonLoader = memo(() => {
  const { colors } = useTheme();
  const animValue = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animValue, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(animValue, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  const opacity = animValue.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.7] });

  const Bone = ({ width, height, style }: any) => (
    <Animated.View
      style={[
        { width, height, borderRadius: RADIUS.md, backgroundColor: colors.textTertiary, opacity },
        style,
      ]}
    />
  );

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4].map(i => (
        <View key={i} style={[styles.card, { backgroundColor: colors.card }]}>
          <Bone height={14} width="60%" />
          <Bone height={11} width="90%" style={{ marginTop: 8 }} />
          <Bone height={11} width="75%" style={{ marginTop: 4 }} />
          <Bone height={20} width="30%" style={{ marginTop: 8, borderRadius: RADIUS.full }} />
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, padding: SPACING.base, gap: SPACING.sm },
  card: {
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
});
