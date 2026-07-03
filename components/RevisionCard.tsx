// components/RevisionCard.tsx
// Shows the next few spaced-repetition revision sessions.
// Urgent items (due today/tomorrow) are visually flagged.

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
import { RevisionItem, Subject } from '../types/dashboard';
import { formatRevisionDate } from '../utils/formatters';

interface RevisionCardProps {
  revisions: RevisionItem[];
}

const SUBJECT_COLORS: Record<Subject, string> = {
  Physics: Colors.physics,
  Chemistry: Colors.chemistry,
  Mathematics: Colors.mathematics,
};

function RevisionRow({ item }: { item: RevisionItem }) {
  const color = SUBJECT_COLORS[item.subject] ?? Colors.accentPrimary;
  const dateLabel = formatRevisionDate(item.daysUntil);

  return (
    <View style={styles.row}>
      <View style={[styles.colorBar, { backgroundColor: color }]} />
      <View style={styles.rowContent}>
        <Text style={styles.topicName} numberOfLines={1}>
          {item.topic}
        </Text>
        <Text style={styles.subjectLabel}>{item.subject}</Text>
      </View>
      <View
        style={[
          styles.dateBadge,
          item.isUrgent
            ? styles.dateBadgeUrgent
            : styles.dateBadgeDefault,
        ]}
      >
        <Text
          style={[
            styles.dateText,
            { color: item.isUrgent ? Colors.danger : Colors.textSecondary },
          ]}
        >
          {dateLabel}
        </Text>
      </View>
    </View>
  );
}

export function RevisionCard({ revisions }: RevisionCardProps) {
  if (revisions.length === 0) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.sectionLabel}>UPCOMING REVISIONS</Text>
      <Text style={styles.cardTitle}>Revision Schedule</Text>
      <View style={styles.list}>
        {revisions.map((item, index) => (
          <React.Fragment key={item.id}>
            <RevisionRow item={item} />
            {index < revisions.length - 1 && (
              <View style={styles.rowDivider} />
            )}
          </React.Fragment>
        ))}
      </View>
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
  sectionLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    color: Colors.accentSecondary,
    letterSpacing: 1.2,
    marginBottom: Spacing.xxs + 2,
  },
  cardTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
    marginBottom: Spacing.lg,
  },
  list: {
    gap: 0,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  colorBar: {
    width: 3,
    height: 36,
    borderRadius: BorderRadius.full,
    flexShrink: 0,
  },
  rowContent: {
    flex: 1,
  },
  topicName: {
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  subjectLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: FontWeight.regular,
  },
  dateBadge: {
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xxs + 2,
  },
  dateBadgeDefault: {
    backgroundColor: Colors.bgElevated,
  },
  dateBadgeUrgent: {
    backgroundColor: Colors.danger + '18',
  },
  dateText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.borderSubtle,
    marginLeft: Spacing.lg + 3,
  },
});