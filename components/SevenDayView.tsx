// components/SevenDayView.tsx
// Full-screen 7-day revision schedule shown when user taps "See All" 
// next to Upcoming Revisions. Clean chronological list per day.

import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { BorderRadius, FontSize, FontWeight, Spacing } from '../constants/spacing';
import { Subject } from '../types/dashboard';

const SUBJECT_COLORS: Record<Subject, string> = {
  Physics: Colors.physics, Chemistry: Colors.chemistry, Mathematics: Colors.mathematics,
};

interface RevisionItem { id: string; topic: string; subject: Subject; scheduledDate: string; daysUntil: number; isUrgent: boolean; }
interface DayBlock { date: string; label: string; items: RevisionItem[]; }

interface Props { days: DayBlock[]; onClose: () => void; }

export function SevenDayView({ days, onClose }: Props) {
  return (
    <SafeAreaView style={s.safe} edges={['top', 'bottom']}>
      <View style={s.header}>
        <Text style={s.title}>7-Day Schedule</Text>
        <TouchableOpacity onPress={onClose} style={s.closeBtn}>
          <Text style={s.closeBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.scroll}>
        {days.map((day, i) => (
          <View key={day.date} style={s.dayBlock}>
            <View style={s.dayHeader}>
              <View style={[s.dayBullet, i === 0 && s.dayBulletToday]} />
              <Text style={[s.dayLabel, i === 0 && s.dayLabelToday]}>{day.label}</Text>
              {day.items.length > 0 && (
                <View style={s.countBadge}>
                  <Text style={s.countText}>{day.items.length}</Text>
                </View>
              )}
            </View>

            {day.items.length === 0 ? (
              <View style={s.emptyDay}>
                <Text style={s.emptyText}>Rest day — no sessions scheduled</Text>
              </View>
            ) : (
              <View style={s.itemList}>
                {day.items.map(item => {
                  const color = SUBJECT_COLORS[item.subject] ?? Colors.accentPrimary;
                  return (
                    <View key={item.id} style={s.item}>
                      <View style={[s.colorBar, { backgroundColor: color }]} />
                      <View style={s.itemInfo}>
                        <Text style={s.itemTopic} numberOfLines={1}>{item.topic}</Text>
                        <Text style={s.itemSubject}>{item.subject}</Text>
                      </View>
                      {item.isUrgent && (
                        <View style={s.urgentBadge}>
                          <Text style={s.urgentText}>Now</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        ))}
        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgBase },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.base, paddingVertical: Spacing.lg, borderBottomWidth: 1, borderBottomColor: Colors.borderSubtle },
  title: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.textPrimary, letterSpacing: -0.3 },
  closeBtn: { padding: Spacing.sm },
  closeBtnText: { fontSize: FontSize.lg, color: Colors.textSecondary, fontWeight: FontWeight.bold },

  scroll: { paddingHorizontal: Spacing.base, paddingTop: Spacing.lg },
  dayBlock: { marginBottom: Spacing.xl },
  dayHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  dayBullet: { width: 8, height: 8, borderRadius: BorderRadius.full, backgroundColor: Colors.borderStrong },
  dayBulletToday: { backgroundColor: Colors.accentPrimary, width: 10, height: 10 },
  dayLabel: { fontSize: FontSize.base, fontWeight: FontWeight.semibold, color: Colors.textSecondary, flex: 1 },
  dayLabelToday: { color: Colors.accentPrimary, fontWeight: FontWeight.bold },
  countBadge: { backgroundColor: Colors.accentPrimary + '22', borderRadius: BorderRadius.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  countText: { fontSize: FontSize.xs, color: Colors.accentPrimary, fontWeight: FontWeight.bold },

  emptyDay: { paddingLeft: Spacing.lg, paddingVertical: Spacing.sm },
  emptyText: { fontSize: FontSize.sm, color: Colors.textMuted, fontStyle: 'italic' },

  itemList: { gap: Spacing.sm },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.bgSurface, borderRadius: BorderRadius.lg, padding: Spacing.md, gap: Spacing.md, borderWidth: 1, borderColor: Colors.borderSubtle },
  colorBar: { width: 3, height: 36, borderRadius: BorderRadius.full, flexShrink: 0 },
  itemInfo: { flex: 1 },
  itemTopic: { fontSize: FontSize.base, fontWeight: FontWeight.semibold, color: Colors.textPrimary, marginBottom: 2 },
  itemSubject: { fontSize: FontSize.xs, color: Colors.textSecondary },
  urgentBadge: { backgroundColor: Colors.danger + '22', borderRadius: BorderRadius.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  urgentText: { fontSize: FontSize.xs, color: Colors.danger, fontWeight: FontWeight.bold },
});