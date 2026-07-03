// components/LoadingScreen.tsx
// Shown while useDashboard is fetching.
// Uses simple animated opacity pulses to simulate a skeleton loader.
// No external library needed.

import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/colors';
import { BorderRadius, Spacing } from '../constants/spacing';

function SkeletonBlock({
  width,
  height,
  borderRadius = BorderRadius.sm,
  opacity,
}: {
  width: number | string;
  height: number;
  borderRadius?: number;
  opacity: Animated.Value;
}) {
  return (
    <Animated.View
      style={[
        styles.skeleton,
        { width: width as any, height, borderRadius, opacity },
      ]}
    />
  );
}

export function LoadingScreen() {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 700,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 700,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Greeting skeleton */}
      <View style={styles.section}>
        <SkeletonBlock width="55%" height={28} opacity={opacity} />
        <SkeletonBlock width="70%" height={14} opacity={opacity} />
      </View>
      {/* Countdown card skeleton */}
      <SkeletonBlock
        width="100%"
        height={130}
        borderRadius={BorderRadius.xl}
        opacity={opacity}
      />
      {/* Mission card skeleton */}
      <SkeletonBlock
        width="100%"
        height={200}
        borderRadius={BorderRadius.xl}
        opacity={opacity}
      />
      {/* Subject cards skeleton */}
      <View style={styles.row}>
        <SkeletonBlock
          width={175}
          height={150}
          borderRadius={BorderRadius.xl}
          opacity={opacity}
        />
        <SkeletonBlock
          width={175}
          height={150}
          borderRadius={BorderRadius.xl}
          opacity={opacity}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgBase,
    padding: Spacing.base,
    gap: Spacing.md,
    paddingTop: Spacing.xl,
  },
  section: {
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  skeleton: {
    backgroundColor: Colors.bgElevated,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
});