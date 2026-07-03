// components/SubjectCard.tsx
// A compact, horizontally-scrollable card representing one subject.
// Shows completion %, confidence %, and a mini progress bar.
// Fixed-width so horizontal scroll layout works predictably.

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/colors';
import {
    BorderRadius,
    FontSize,
    FontWeight,
    Shadow,
    Spacing,
} from '../constants/spacing';
import { SubjectProgress } from '../types/dashboard';
import { toPercent } from '../utils/formatters';

interface SubjectCardProps {
  subject: SubjectProgress;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  const { subject: name, completionPercent, confidencePercent, color, icon } = subject;

  return (
    <View style={[styles.card, { borderTopColor: color, borderTopWidth: 2 }]}>
      {/* Icon + Subject Name */}
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={styles.subjectName}>{name}</Text>
      </View>

      {/* Completion */}
      <View style={styles.metricBlock}>
        <View style={styles.metricHeader}>
          <Text style={styles.metricLabel}>Completion</Text>
          <Text style={[styles.metricValue, { color }]}>
            {toPercent(completionPercent)}
          </Text>
        </View>
        <View style={styles.barTrack}>
          <View
            style={[
              styles.barFill,
              {
                width: `${completionPercent}%`,
                backgroundColor: color,
              },
            ]}
          />
        </View>
      </View>

      {/* Confidence */}
      <View style={styles.metricBlock}>
        <View style={styles.metricHeader}>
          <Text style={styles.metricLabel}>Confidence</Text>
          <Text style={[styles.metricValue, { color: Colors.textSecondary }]}>
            {toPercent(confidencePercent)}
          </Text>
        </View>
        <View style={styles.barTrack}>
          <View
            style={[
              styles.barFill,
              {
                width: `${confidencePercent}%`,
                backgroundColor: Colors.bgElevated,
                borderWidth: 0,
              },
            ]}
          />
          {/* Confidence uses a dashed/lighter fill */}
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                width: `${confidencePercent}%`,
                backgroundColor: color + '55',
                borderRadius: BorderRadius.full,
              },
            ]}
          />
        </View>
      </View>

      {/* Revision badge */}
      {subject.nextRevisionDate && (
        <View style={[styles.revisionBadge, { backgroundColor: color + '18' }]}>
          <Text style={[styles.revisionText, { color }]}>
            Next rev. soon
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 175,
    backgroundColor: Colors.bgSurface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginRight: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    ...Shadow.sm,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    marginBottom: Spacing.lg,
  },
  icon: {
    fontSize: 20,
  },
  subjectName: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.2,
  },
  metricBlock: {
    marginBottom: Spacing.md,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  metricLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  metricValue: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
  },
  barTrack: {
    height: 5,
    backgroundColor: Colors.bgElevated,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  revisionBadge: {
    alignSelf: 'flex-start',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    marginTop: Spacing.sm,
  },
  revisionText: {
    fontSize: FontSize.xs - 1,
    fontWeight: FontWeight.semibold,
    letterSpacing: 0.3,
  },
});