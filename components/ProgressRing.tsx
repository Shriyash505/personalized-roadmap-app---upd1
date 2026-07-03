// components/ProgressRing.tsx
// Pure SVG circular progress ring. No external library dependency.
// Accepts any size, stroke width, color, and progress value (0–100).
// Used in MissionCard and potentially Subject detail screens.

import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '../constants/colors';
import { FontSize, FontWeight } from '../constants/spacing';

interface ProgressRingProps {
  progress: number;          // 0–100
  size?: number;             // diameter in px
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;            // Text shown inside the ring
  sublabel?: string;
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function ProgressRing({
  progress,
  size = 80,
  strokeWidth = 7,
  color = Colors.accentPrimary,
  trackColor = Colors.bgElevated,
  label,
  sublabel,
}: ProgressRingProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: progress,
      duration: 1000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false, // SVG props don't support native driver
    }).start();
  }, [progress]);

  const strokeDashoffset = animatedValue.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  const center = size / 2;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        {/* Track circle */}
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress arc */}
        <AnimatedCircle
          cx={center}
          cy={center}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          // Start arc from top (12 o'clock position)
          rotation="-90"
          origin={`${center}, ${center}`}
        />
      </Svg>
      {/* Center label */}
      {label !== undefined ? (
        <View style={styles.labelContainer}>
          <Text style={[styles.labelText, { color }]}>{label}</Text>
          {sublabel ? (
            <Text style={styles.sublabelText}>{sublabel}</Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelContainer: {
    alignItems: 'center',
  },
  labelText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    letterSpacing: -0.3,
  },
  sublabelText: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
    marginTop: 1,
  },
});