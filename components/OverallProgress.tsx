// components/OverallProgress.tsx
// A horizontal stat bar showing the total syllabus completion across all subjects.
// Sits above the subject cards row as a high-level summary.

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/colors';
import {
    BorderRadius,
    FontSize,
    FontWeight,
    Spacing,
} from '../constants/spacing';
import { toPercent } from '../utils/formatters';

interface OverallProgressProps {
  completionPercent: number; // 0–100
}

export function OverallProgress({ completionPercent }: OverallProgressProps) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionLabel}>OVERALL SYLLABUS</Text>
        <Text style={styles.percentValue}>
          {toPercent(completionPercent)}
        </Text>
      </View>
      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            { width: `${completionPercent}%` },
          ]}
        />
      </View>
      <Text style={styles.helperText}>
        {100 - Math.round(completionPercent)}% remaining to master before your exam
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.base,
    marginTop: Spacing.xxl,
    marginBottom: Spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  sectionLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.textMuted,
    letterSpacing: 1.2,
  },
  percentValue: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.accentPrimary,
  },
  barTrack: {
    height: 6,
    backgroundColor: Colors.bgElevated,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.accentPrimary,
    borderRadius: BorderRadius.full,
  },
  helperText: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.regular,
    marginTop: Spacing.xxs,
  },
});