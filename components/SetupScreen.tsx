// components/SetupScreen.tsx — Milestone 4
// Manual chapter typing removed. Step 3 is now an expandable checklist
// (Physics/Chemistry/Maths) built from constants/syllabus.ts.

import React, { useState } from 'react';
import {
  Alert, KeyboardAvoidingView, Platform, ScrollView, StatusBar,
  StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import { BorderRadius, FontSize, FontWeight, Shadow, Spacing } from '../constants/spacing';
import { CHEMISTRY_CHAPTERS, MATH_CHAPTERS, PHYSICS_CHAPTERS, SyllabusChapter } from '../constants/syllabus';
import { SetupParams } from '../hooks/useDashboard';
import { Subject } from '../types/dashboard';

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xxl }}>
      {Array.from({ length: total }).map((_, i) => (
        <View key={i} style={{ flex: 1, height: 4, borderRadius: BorderRadius.full,
          backgroundColor: i < current ? Colors.accentPrimary : i === current ? Colors.accentPrimary + '80' : Colors.bgElevated }} />
      ))}
    </View>
  );
}

function InputField({ label, value, onChangeText, placeholder, keyboardType = 'default' }: {
  label: string; value: string; onChangeText: (v: string) => void; placeholder: string; keyboardType?: 'default' | 'numeric';
}) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ marginBottom: Spacing.lg }}>
      <Text style={inf.label}>{label}</Text>
      <TextInput
        style={[inf.input, focused && inf.inputFocused]}
        value={value} onChangeText={onChangeText} placeholder={placeholder}
        placeholderTextColor={Colors.textMuted} keyboardType={keyboardType}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} autoCorrect={false}
      />
    </View>
  );
}
const inf = StyleSheet.create({
  label: { fontSize: FontSize.sm, fontWeight: FontWeight.semibold, color: Colors.textSecondary, marginBottom: Spacing.xs },
  input: { backgroundColor: Colors.bgElevated, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md, fontSize: FontSize.base, color: Colors.textPrimary, borderWidth: 1, borderColor: Colors.borderDefault },
  inputFocused: { borderColor: Colors.accentPrimary },
});

// ── Checklist Section (expandable, parent checkbox toggles all children) ──

function SubjectChecklist({
  subject, color, icon, chapters, selected, onToggleChapter, onToggleAll,
}: {
  subject: Subject; color: string; icon: string; chapters: SyllabusChapter[];
  selected: Set<string>; onToggleChapter: (id: string) => void; onToggleAll: (ids: string[], selectAll: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const ids = chapters.map(c => c.id);
  const selectedCount = ids.filter(id => selected.has(id)).length;
  const allSelected = selectedCount === ids.length;
  const someSelected = selectedCount > 0 && !allSelected;

  return (
    <View style={sc.card}>
      <TouchableOpacity style={sc.header} onPress={() => setExpanded(e => !e)} activeOpacity={0.7}>
        <TouchableOpacity
          style={[sc.checkbox, { borderColor: color }, allSelected && { backgroundColor: color }]}
          onPress={() => onToggleAll(ids, !allSelected)}
        >
          {allSelected && <Text style={sc.checkmark}>✓</Text>}
          {someSelected && <View style={[sc.dash, { backgroundColor: color }]} />}
        </TouchableOpacity>
        <Text style={sc.icon}>{icon}</Text>
        <View style={{ flex: 1 }}>
          <Text style={sc.subjectName}>{subject}</Text>
          <Text style={sc.countText}>{selectedCount}/{ids.length} chapters selected</Text>
        </View>
        <Text style={[sc.chevron, { color }]}>{expanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={sc.chapterList}>
          {chapters.map(ch => {
            const isSel = selected.has(ch.id);
            return (
              <TouchableOpacity key={ch.id} style={sc.chapterRow} onPress={() => onToggleChapter(ch.id)} activeOpacity={0.6}>
                <View style={[sc.chapterCheckbox, { borderColor: color }, isSel && { backgroundColor: color }]}>
                  {isSel && <Text style={sc.chapterCheckmark}>✓</Text>}
                </View>
                <Text style={[sc.chapterTitle, isSel && { color: Colors.textPrimary }]} numberOfLines={1}>{ch.title}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}
const sc = StyleSheet.create({
  card: { backgroundColor: Colors.bgSurface, borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: Colors.borderDefault, marginBottom: Spacing.md, overflow: 'hidden' },
  header: { flexDirection: 'row', alignItems: 'center', padding: Spacing.lg, gap: Spacing.md },
  checkbox: { width: 24, height: 24, borderRadius: BorderRadius.xs, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  checkmark: { color: Colors.textPrimary, fontSize: FontSize.sm, fontWeight: FontWeight.bold },
  dash: { width: 10, height: 2, borderRadius: 1 },
  icon: { fontSize: 22 },
  subjectName: { fontSize: FontSize.base, fontWeight: FontWeight.bold, color: Colors.textPrimary },
  countText: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 2 },
  chevron: { fontSize: FontSize.sm, fontWeight: FontWeight.bold },
  chapterList: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md, gap: Spacing.sm },
  chapterRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.xs },
  chapterCheckbox: { width: 18, height: 18, borderRadius: BorderRadius.xs, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  chapterCheckmark: { color: Colors.textPrimary, fontSize: 10, fontWeight: FontWeight.bold },
  chapterTitle: { fontSize: FontSize.sm, color: Colors.textSecondary, flex: 1 },
});

interface SetupScreenProps { onComplete: (params: SetupParams) => Promise<void>; }
const TOTAL_STEPS = 3;

export function SetupScreen({ onComplete }: SetupScreenProps) {
  const [step, setStep] = useState(0);
  const [isSubmitting, setSubmitting] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [examName, setExamName] = useState('');
  const [examTag, setExamTag] = useState('');
  const [examDay, setExamDay] = useState('');
  const [examMonth, setExamMonth] = useState('');
  const [examYear, setExamYear] = useState('');
  const [selected, setSelected] = useState<Set<string>>(
    new Set([...PHYSICS_CHAPTERS, ...CHEMISTRY_CHAPTERS, ...MATH_CHAPTERS].map(c => c.id)) // all selected by default
  );

  function toggleChapter(id: string) {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }
  function toggleAll(ids: string[], selectAll: boolean) {
    setSelected(prev => {
      const next = new Set(prev);
      ids.forEach(id => selectAll ? next.add(id) : next.delete(id));
      return next;
    });
  }

  function buildExamDateISO(): string {
    return `${examYear}-${examMonth.padStart(2,'0')}-${examDay.padStart(2,'0')}`;
  }

  function validateStep(): string | null {
    if (step === 0 && !studentName.trim()) return 'Please enter your name.';
    if (step === 1) {
      if (!examName.trim()) return 'Please enter your exam name.';
      if (!examDay || !examMonth || !examYear) return 'Please enter the full exam date.';
      const d = +examDay, m = +examMonth, y = +examYear;
      if (d < 1 || d > 31) return 'Enter a valid day.';
      if (m < 1 || m > 12) return 'Enter a valid month.';
      if (y < 2025 || y > 2035) return 'Enter a valid year.';
      if (new Date(buildExamDateISO()) <= new Date()) return 'Exam date must be in the future.';
    }
    return null;
  }

  function handleNext() {
    const err = validateStep();
    if (err) { Alert.alert('Check your input', err); return; }
    setStep(s => s + 1);
  }

  async function handleGenerate() {
    setSubmitting(true);
    try {
      await onComplete({
        studentName: studentName.trim(), examName: examName.trim(),
        examDate: buildExamDateISO(), examTag: examTag.trim() || examName.trim(),
        selectedChapterIds: Array.from(selected),
      });
    } catch { Alert.alert('Error', 'Something went wrong. Please try again.'); }
    finally { setSubmitting(false); }
  }

  return (
    <SafeAreaView style={s.safe} edges={['top','bottom']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bgBase} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={s.header}>
            <Text style={s.appName}>StudyOS</Text>
            <StepIndicator current={step} total={TOTAL_STEPS} />
          </View>

          {step === 0 && (
            <View>
              <Text style={s.stepLabel}>STEP 1 OF 3</Text>
              <Text style={s.stepTitle}>What's your name?</Text>
              <View style={s.card}>
                <InputField label="Your Name" value={studentName} onChangeText={setStudentName} placeholder="e.g. Sirik" />
              </View>
            </View>
          )}

          {step === 1 && (
            <View>
              <Text style={s.stepLabel}>STEP 2 OF 3</Text>
              <Text style={s.stepTitle}>Tell me about{'\n'}your exam.</Text>
              <View style={s.card}>
                <InputField label="Exam Name" value={examName} onChangeText={setExamName} placeholder="e.g. JEE Main" />
                <InputField label="Category (optional)" value={examTag} onChangeText={setExamTag} placeholder="e.g. Engineering Entrance" />
                <Text style={inf.label}>Exam Date</Text>
                <View style={s.dateRow}>
                  <TextInput style={[s.dateInput, { width: 58 }]} value={examDay} onChangeText={v => setExamDay(v.replace(/\D/g,'').slice(0,2))} placeholder="DD" placeholderTextColor={Colors.textMuted} keyboardType="numeric" maxLength={2} />
                  <Text style={s.dateSep}>/</Text>
                  <TextInput style={[s.dateInput, { width: 58 }]} value={examMonth} onChangeText={v => setExamMonth(v.replace(/\D/g,'').slice(0,2))} placeholder="MM" placeholderTextColor={Colors.textMuted} keyboardType="numeric" maxLength={2} />
                  <Text style={s.dateSep}>/</Text>
                  <TextInput style={[s.dateInput, { width: 80 }]} value={examYear} onChangeText={v => setExamYear(v.replace(/\D/g,'').slice(0,4))} placeholder="YYYY" placeholderTextColor={Colors.textMuted} keyboardType="numeric" maxLength={4} />
                </View>
              </View>
            </View>
          )}

          {step === 2 && (
            <View>
              <Text style={s.stepLabel}>STEP 3 OF 3</Text>
              <Text style={s.stepTitle}>Confirm your{'\n'}syllabus.</Text>
              <Text style={s.stepSubtitle}>The full IIT JEE syllabus is pre-loaded. Untick anything you've already mastered or don't need.</Text>
              <View style={{ marginTop: Spacing.xl }}>
                <SubjectChecklist subject="Physics" color={Colors.physics} icon="⚛️" chapters={PHYSICS_CHAPTERS} selected={selected} onToggleChapter={toggleChapter} onToggleAll={toggleAll} />
                <SubjectChecklist subject="Chemistry" color={Colors.chemistry} icon="🧪" chapters={CHEMISTRY_CHAPTERS} selected={selected} onToggleChapter={toggleChapter} onToggleAll={toggleAll} />
                <SubjectChecklist subject="Mathematics" color={Colors.mathematics} icon="📐" chapters={MATH_CHAPTERS} selected={selected} onToggleChapter={toggleChapter} onToggleAll={toggleAll} />
              </View>
            </View>
          )}

          <View style={s.navRow}>
            {step > 0 && (
              <TouchableOpacity style={s.backBtn} onPress={() => setStep(s => s - 1)} activeOpacity={0.7}>
                <Text style={s.backBtnText}>← Back</Text>
              </TouchableOpacity>
            )}
            {step < TOTAL_STEPS - 1 ? (
              <TouchableOpacity style={s.nextBtn} onPress={handleNext} activeOpacity={0.8}>
                <Text style={s.nextBtnText}>Continue →</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity style={[s.nextBtn, isSubmitting && { opacity: 0.5 }]} onPress={handleGenerate} disabled={isSubmitting} activeOpacity={0.8}>
                <Text style={s.nextBtnText}>{isSubmitting ? 'Building your roadmap…' : '🚀  Generate Roadmap'}</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={{ height: Spacing.xxxl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgBase },
  scrollContent: { paddingHorizontal: Spacing.base, paddingBottom: Spacing.xxl },
  header: { paddingTop: Spacing.xl, marginBottom: Spacing.xl },
  appName: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.accentPrimary, letterSpacing: 2, textTransform: 'uppercase', marginBottom: Spacing.xl },
  stepLabel: { fontSize: FontSize.xs, fontWeight: FontWeight.semibold, color: Colors.accentPrimary, letterSpacing: 1.5, marginBottom: Spacing.sm },
  stepTitle: { fontSize: FontSize.xxxl, fontWeight: FontWeight.extrabold, color: Colors.textPrimary, letterSpacing: -1, lineHeight: FontSize.xxxl * 1.15, marginBottom: Spacing.md },
  stepSubtitle: { fontSize: FontSize.base, color: Colors.textSecondary, lineHeight: FontSize.base * 1.6 },
  card: { backgroundColor: Colors.bgSurface, borderRadius: BorderRadius.xl, padding: Spacing.xl, borderWidth: 1, borderColor: Colors.borderDefault, marginTop: Spacing.xl, ...Shadow.sm },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  dateInput: { backgroundColor: Colors.bgElevated, borderRadius: BorderRadius.md, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, fontSize: FontSize.base, color: Colors.textPrimary, borderWidth: 1, borderColor: Colors.borderDefault, textAlign: 'center' },
  dateSep: { fontSize: FontSize.lg, color: Colors.textMuted, fontWeight: FontWeight.bold },
  navRow: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.xl },
  backBtn: { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xl, borderRadius: BorderRadius.lg, backgroundColor: Colors.bgSurface, borderWidth: 1, borderColor: Colors.borderDefault, justifyContent: 'center' },
  backBtnText: { fontSize: FontSize.base, fontWeight: FontWeight.semibold, color: Colors.textSecondary },
  nextBtn: { flex: 1, paddingVertical: Spacing.lg, borderRadius: BorderRadius.lg, backgroundColor: Colors.accentPrimary, alignItems: 'center', justifyContent: 'center', ...Shadow.lg },
  nextBtnText: { fontSize: FontSize.base, fontWeight: FontWeight.bold, color: Colors.textPrimary },
});