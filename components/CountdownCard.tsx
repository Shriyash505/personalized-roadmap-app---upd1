// components/CountdownCard.tsx
// Displays exam name, days remaining, and a subtle urgency label.

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/colors';
import { BorderRadius, FontSize, FontWeight, Shadow, Spacing } from '../constants/spacing';
import { ExamCountdown } from '../types/dashboard';

interface CountdownCardProps {
  exam: ExamCountdown;
}

export function CountdownCard({ exam }: CountdownCardProps) {
  const urgencyColor =
    exam.daysLeft <= 30
      ? Colors.danger
      : exam.daysLeft <= 90
      ? Colors.warning
      : Colors.accentPrimary;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.tagPill, { backgroundColor: urgencyColor + '22' }]}>
          <Text style={[styles.tagText, { color: urgencyColor }]}>
            {exam.tag ?? 'Exam'}
          </Text>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.leftSide}>
          <Text style={styles.examName}>{exam.examName}</Text>
          <Text style={styles.dateLabel}>Your target exam</Text>
        </View>
        <View style={styles.rightSide}>
          <Text style={[styles.daysCount, { color: urgencyColor }]}>
            {exam.daysLeft}
          </Text>
          <Text style={styles.daysLabel}>days left</Text>
        </View>
      </View>

      <View style={styles.progressBarTrack}>
        <View
          style={[
            styles.progressBarFill,
            {
              width: `${Math.min(100, ((365 - exam.daysLeft) / 365) * 100)}%`,
              backgroundColor: urgencyColor,
            },
          ]}
        />
      </View>
      <Text style={styles.progressHint}>
        {Math.round(((365 - exam.daysLeft) / 365) * 100)}% of prep time used
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.base,
    marginTop: Spacing.md,
    backgroundColor: Colors.bgSurface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
    ...Shadow.md,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  tagPill: {
    alignSelf: 'flex-start',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xxs + 2,
  },
  tagText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  body: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: Spacing.lg,
  },
  leftSide: {
    flex: 1,
  },
  examName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
    marginBottom: Spacing.xxs,
  },
  dateLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeight.regular,
  },
  rightSide: {
    alignItems: 'flex-end',
  },
  daysCount: {
    fontSize: FontSize.display,
    fontWeight: FontWeight.extrabold,
    letterSpacing: -1.5,
    lineHeight: FontSize.display * 1.1,
  },
  daysLabel: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },
  progressBarTrack: {
    height: 3,
    backgroundColor: Colors.bgElevated,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  progressHint: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
});