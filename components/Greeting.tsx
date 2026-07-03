// components/Greeting.tsx
// Purely presentational. Receives the greeting string as a prop,
// renders it with the correct visual hierarchy.
// Time-logic lives in useGreeting hook — not here.

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/colors';
import { FontSize, FontWeight, Spacing } from '../constants/spacing';

interface GreetingProps {
  greeting: string;
  subtitle?: string;
}

export function Greeting({ greeting, subtitle }: GreetingProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.greetingText}>{greeting} 👋</Text>
      {subtitle ? (
        <Text style={styles.subtitleText}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  greetingText: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  subtitleText: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.regular,
    color: Colors.textSecondary,
    marginTop: Spacing.xxs,
    letterSpacing: 0.1,
  },
});