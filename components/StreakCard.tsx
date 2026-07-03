// components/StreakCard.tsx
// Displays the current study streak, longest streak, and a 7-day activity grid.
// Psychologically motivating — students see their momentum at a glance.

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
import { StudyStreak } from '../types/dashboard';
import { ordinal } from '../utils/formatters';

interface StreakCardProps {
  streak: StudyStreak;
}

const WEEKDAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function StreakCard({ streak }: StreakCardProps) {
  const { currentStreak, longestStreak, todayCompleted, weeklyActivity } = streak;

  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.header}>
        <View>
          <Text style={styles.sectionLabel}>STUDY STREAK</Text>
          <View style={styles.streakRow}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={styles.streakCount}>{currentStreak}</Text>
            <Text style={styles.streakUnit}> days</Text>
          </View>
        </View>
        <View style={styles.longestBadge}>
          <Text style={styles.longestLabel}>Best</Text>
          <Text style={styles.longestValue}>{ordinal(longestStreak)}</Text>
        </View>
      </View>

      {/* Weekly grid */}
      <View style={styles.weekGrid}>
        {WEEKDAY_LABELS.map((day, idx) => {
          const active = weeklyActivity[idx] ?? false;
          const isToday = idx === new Date().getDay() - 1; // Mon=0
          return (
            <View key={idx} style={styles.dayColumn}>
              <Text style={[styles.dayLabel, isToday && styles.dayLabelToday]}>
                {day}
              </Text>
              <View
                style={[
                  styles.dayDot,
                  active
                    ? styles.dayDotActive
                    : styles.dayDotInactive,
                  isToday && !active && styles.dayDotToday,
                ]}
              />
            </View>
          );
        })}
      </View>

      {/* Status message */}
      <Text style={styles.statusMessage}>
        {todayCompleted
          ? '✅ Today\'s goal complete — keep it up!'
          : `⏳ Complete today's tasks to keep your ${currentStreak}-day streak!`}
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
    ...Shadow.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xl,
  },
  sectionLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.streakOrange,
    letterSpacing: 1.2,
    marginBottom: Spacing.xs,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  streakEmoji: {
    fontSize: FontSize.xxl,
    marginRight: Spacing.xxs,
    lineHeight: FontSize.xxl * 1.3,
  },
  streakCount: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.textPrimary,
    letterSpacing: -1,
    lineHeight: FontSize.xxxl * 1.1,
  },
  streakUnit: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    marginBottom: 3,
  },
  longestBadge: {
    backgroundColor: Colors.bgElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  longestLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
    marginBottom: 2,
  },
  longestValue: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.streakOrange,
  },
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  dayColumn: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  dayLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.textMuted,
  },
  dayLabelToday: {
    color: Colors.accentPrimary,
    fontWeight: FontWeight.bold,
  },
  dayDot: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.sm,
  },
  dayDotActive: {
    backgroundColor: Colors.streakOrange,
  },
  dayDotInactive: {
    backgroundColor: Colors.bgElevated,
    borderWidth: 1,
    borderColor: Colors.borderDefault,
  },
  dayDotToday: {
    borderColor: Colors.accentPrimary,
    borderWidth: 2,
  },
  statusMessage: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeight.regular,
    lineHeight: FontSize.sm * 1.5,
  },
});