// components/MissionCard.tsx — Milestone 4
// REMOVED: all time/duration display (Est. Time, Remaining, per-task duration badges)
// KEPT: task list, progress ring, task/completion counts

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/colors';
import { BorderRadius, FontSize, FontWeight, Shadow, Spacing } from '../constants/spacing';
import { Subject, TaskItem, TodayMission } from '../types/dashboard';
import { ProgressRing } from './ProgressRing';

interface MissionCardProps {
  mission: TodayMission;
  onToggleTask?: (taskId: string) => void;
}

const SUBJECT_COLORS: Record<Subject, string> = {
  Physics: Colors.physics, Chemistry: Colors.chemistry, Mathematics: Colors.mathematics,
};

function TaskRow({ task, onToggle }: { task: TaskItem; onToggle?: () => void }) {
  const color = SUBJECT_COLORS[task.subject] ?? Colors.accentPrimary;
  return (
    <TouchableOpacity style={styles.taskRow} onPress={onToggle} activeOpacity={onToggle ? 0.6 : 1} disabled={!onToggle}>
      <View style={[styles.taskDot, { backgroundColor: task.isCompleted ? color : Colors.bgElevated, borderColor: color }]} />
      <View style={styles.taskInfo}>
        <Text style={[styles.taskTitle, task.isCompleted && styles.taskTitleCompleted]} numberOfLines={1}>
          {task.title}
        </Text>
        {/* Subject label only — NO duration badge */}
        <Text style={styles.taskSubject}>{task.subject}</Text>
      </View>
      {task.isCompleted && <Text style={[styles.check, { color }]}>✓</Text>}
    </TouchableOpacity>
  );
}

export function MissionCard({ mission, onToggleTask }: MissionCardProps) {
  const pct = mission.tasks.length > 0 ? Math.round((mission.completedTasks / mission.tasks.length) * 100) : 0;
  const visible = mission.tasks.slice(0, 4);
  const extra = mission.tasks.length - visible.length;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.sectionLabel}>TODAY'S MISSION</Text>
          <Text style={styles.cardTitle}>Study Plan</Text>
        </View>
        <ProgressRing progress={pct} size={72} strokeWidth={6} color={Colors.accentPrimary} label={`${pct}%`} sublabel="done" />
      </View>

      {/* Stats row — Tasks count only, no time */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mission.completedTasks}/{mission.tasks.length}</Text>
          <Text style={styles.statLabel}>Tasks</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{mission.tasks.length - mission.completedTasks}</Text>
          <Text style={styles.statLabel}>Remaining</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.taskList}>
        {visible.map(task => (
          <TaskRow key={task.id} task={task} onToggle={onToggleTask ? () => onToggleTask(task.id) : undefined} />
        ))}
        {extra > 0 && <Text style={styles.moreHint}>+{extra} more task{extra > 1 ? 's' : ''}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: Spacing.base, marginTop: Spacing.md, backgroundColor: Colors.bgSurface, borderRadius: BorderRadius.xl, padding: Spacing.xl, borderWidth: 1, borderColor: Colors.borderDefault, ...Shadow.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.lg },
  sectionLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, color: Colors.accentPrimary, letterSpacing: 1.2, marginBottom: Spacing.xxs + 2 },
  cardTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.textPrimary, letterSpacing: -0.4 },
  statsRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.bgElevated, borderRadius: BorderRadius.md, padding: Spacing.md, marginBottom: Spacing.lg },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.textPrimary, marginBottom: 2 },
  statLabel: { fontSize: FontSize.xs, color: Colors.textMuted, fontWeight: FontWeight.medium },
  statDivider: { width: 1, height: 28, backgroundColor: Colors.borderDefault },
  divider: { height: 1, backgroundColor: Colors.borderSubtle, marginBottom: Spacing.lg },
  taskList: { gap: Spacing.md },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  taskDot: { width: 14, height: 14, borderRadius: BorderRadius.full, borderWidth: 2, flexShrink: 0 },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: FontSize.base, fontWeight: FontWeight.medium, color: Colors.textPrimary, marginBottom: 1 },
  taskTitleCompleted: { color: Colors.textMuted, textDecorationLine: 'line-through' },
  taskSubject: { fontSize: FontSize.xs, color: Colors.textSecondary },
  check: { fontSize: FontSize.base, fontWeight: FontWeight.bold },
  moreHint: { fontSize: FontSize.sm, color: Colors.textMuted, fontWeight: FontWeight.medium, paddingLeft: Spacing.xl + 2, marginTop: Spacing.xxs },
});