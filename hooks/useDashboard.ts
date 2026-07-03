// hooks/useDashboard.ts — Milestone 4
// Changes: checklist-based setup (no manual typing), subject tree data getter,
// 7-day revision schedule builder, duration fields kept internally (still used
// for roadmap math) but no longer required for display.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Colors } from '../constants/colors';
import { FULL_SYLLABUS, groupIntoNodes, SyllabusChapter } from '../constants/syllabus';
import { DashboardData, RevisionItem, Subject, TaskItem } from '../types/dashboard';

export interface Chapter {
  id: string;
  title: string;
  subject: Subject;
  durationMinutes: number;
  isCompleted: boolean;
  completedDate?: string;
  scheduledDate?: string;
}

export interface SetupParams {
  studentName: string;
  examName: string;
  examDate: string;
  examTag: string;
  selectedChapterIds: string[]; // from the checklist onboarding
}

interface PersistedState {
  isSetupComplete: boolean;
  examName: string;
  examDate: string;
  examTag: string;
  studentName: string;
  chapters: Chapter[];
  streak: {
    currentStreak: number;
    longestStreak: number;
    lastStudyDate: string;
    weeklyActivity: boolean[];
  };
}

const STORAGE_KEY = '@studyos_v4_state';
const DEFAULT_DURATION = 40;

async function loadState(): Promise<PersistedState | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
async function saveState(s: PersistedState) {
  try { await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
}
async function clearState() {
  try { await AsyncStorage.removeItem(STORAGE_KEY); } catch {}
}

function todayISO() { return new Date().toISOString().split('T')[0]; }
function addDays(iso: string, days: number) {
  const d = new Date(iso); d.setDate(d.getDate() + days); return d.toISOString().split('T')[0];
}
function calcDaysLeft(examDateISO: string): number {
  const today = new Date(); today.setHours(0,0,0,0);
  const exam = new Date(examDateISO); exam.setHours(0,0,0,0);
  return Math.max(0, Math.ceil((exam.getTime() - today.getTime()) / 86400000));
}

function buildRoadmap(chapters: Chapter[], daysLeft: number): Chapter[] {
  const remaining = chapters.filter(c => !c.isCompleted);
  const completed = chapters.filter(c => c.isCompleted);
  if (remaining.length === 0 || daysLeft <= 0) return chapters;

  const bySubject: Record<Subject, Chapter[]> = { Physics: [], Chemistry: [], Mathematics: [] };
  remaining.forEach(c => bySubject[c.subject]?.push(c));
  const subjects: Subject[] = ['Physics', 'Chemistry', 'Mathematics'];
  const interleaved: Chapter[] = [];
  let idx = 0;
  while (interleaved.length < remaining.length) {
    const active = subjects.filter(s => bySubject[s].length > 0);
    if (active.length === 0) break;
    const s = active[idx % active.length];
    interleaved.push(bySubject[s].shift()!);
    idx++;
  }
  const perDay = Math.max(1, Math.min(3, Math.ceil(interleaved.length / daysLeft)));
  const today = todayISO();
  const scheduled = interleaved.map((c, i) => ({ ...c, scheduledDate: addDays(today, Math.floor(i / perDay)) }));
  return [...completed, ...scheduled];
}

function calcSubjectProgress(chapters: Chapter[]) {
  const META: Record<Subject, { color: string; icon: string }> = {
    Physics: { color: Colors.physics, icon: '⚛️' },
    Chemistry: { color: Colors.chemistry, icon: '🧪' },
    Mathematics: { color: Colors.mathematics, icon: '📐' },
  };
  return (['Physics','Chemistry','Mathematics'] as Subject[]).map(subject => {
    const all = chapters.filter(c => c.subject === subject);
    const done = all.filter(c => c.isCompleted);
    if (all.length === 0) return { subject, completionPercent: 0, confidencePercent: 0, nextRevisionDate: undefined, color: META[subject].color, icon: META[subject].icon };
    const completionPercent = Math.round((done.length / all.length) * 100);
    const sevenAgo = new Date(); sevenAgo.setDate(sevenAgo.getDate() - 7);
    const recent = done.filter(c => c.completedDate && new Date(c.completedDate) >= sevenAgo);
    const confidencePercent = Math.min(100, Math.round(completionPercent * 0.7) + Math.round((recent.length / all.length) * 30));
    const next = chapters.filter(c => c.subject === subject && !c.isCompleted && c.scheduledDate).sort((a,b) => a.scheduledDate! > b.scheduledDate! ? 1 : -1)[0];
    return { subject, completionPercent, confidencePercent, nextRevisionDate: next?.scheduledDate, color: META[subject].color, icon: META[subject].icon };
  });
}

function buildTodayMission(chapters: Chapter[]) {
  const today = todayISO();
  const todays = chapters.filter(c => c.scheduledDate === today);
  const tasks: TaskItem[] = todays.map(c => ({ id: c.id, title: c.title, subject: c.subject, durationMinutes: c.durationMinutes, isCompleted: c.isCompleted }));
  return { tasks, totalEstimatedMinutes: tasks.reduce((s,t) => s + t.durationMinutes, 0), completedTasks: tasks.filter(t => t.isCompleted).length };
}

function buildUpcomingRevisions(chapters: Chapter[]): RevisionItem[] {
  const today = todayISO();
  return chapters.filter(c => !c.isCompleted && c.scheduledDate && c.scheduledDate > today)
    .sort((a,b) => a.scheduledDate! > b.scheduledDate! ? 1 : -1).slice(0, 5)
    .map(c => {
      const d = Math.ceil((new Date(c.scheduledDate!).getTime() - new Date(today).getTime()) / 86400000);
      return { id: c.id, topic: c.title, subject: c.subject, scheduledDate: c.scheduledDate!, daysUntil: d, isUrgent: d <= 1 };
    });
}

/** 7-day chronological schedule for the "See All" revision view. */
export function buildSevenDaySchedule(chapters: Chapter[]) {
  const today = todayISO();
  const days: { date: string; label: string; items: RevisionItem[] }[] = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(today, i);
    const items = chapters.filter(c => !c.isCompleted && c.scheduledDate === date).map(c => ({
      id: c.id, topic: c.title, subject: c.subject, scheduledDate: date,
      daysUntil: i, isUrgent: i <= 1,
    }));
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    days.push({ date, label, items });
  }
  return days;
}

function calcOverallCompletion(chapters: Chapter[]): number {
  if (chapters.length === 0) return 0;
  return Math.round((chapters.filter(c => c.isCompleted).length / chapters.length) * 100);
}

function updateStreak(streak: PersistedState['streak'], now: string): PersistedState['streak'] {
  if (streak.lastStudyDate === now) return streak;
  const last = new Date(streak.lastStudyDate || '2000-01-01');
  const today = new Date(now);
  const diff = Math.round((today.getTime() - last.getTime()) / 86400000);
  const newStreak = diff === 1 ? streak.currentStreak + 1 : 1;
  const mondayIdx = today.getDay() === 0 ? 6 : today.getDay() - 1;
  const activity = [...streak.weeklyActivity]; activity[mondayIdx] = true;
  return { currentStreak: newStreak, longestStreak: Math.max(streak.longestStreak, newStreak), lastStudyDate: now, weeklyActivity: activity };
}

function emptyState(): PersistedState {
  return {
    isSetupComplete: false, examName: '', examDate: '', examTag: '', studentName: '', chapters: [],
    streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: '', weeklyActivity: [false,false,false,false,false,false,false] },
  };
}

export interface UseDashboardReturn {
  data: DashboardData | null;
  isLoading: boolean;
  error: string | null;
  isSetupComplete: boolean;
  chapters: Chapter[];
  examDate: string;
  toggleTask: (taskId: string) => Promise<void>;
  setupRoadmap: (params: SetupParams) => Promise<void>;
  resetSetup: () => Promise<void>;
  refresh: () => void;
  getSubjectTree: (subject: Subject) => { nodes: ReturnType<typeof groupIntoNodes>; chapters: Chapter[] };
  getSevenDaySchedule: () => ReturnType<typeof buildSevenDaySchedule>;
}

export function useDashboard(): UseDashboardReturn {
  const [state, setState] = useState<PersistedState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<PersistedState | null>(null);
  ref.current = state;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setIsLoading(true);
        const saved = await loadState();
        if (cancelled) return;
        if (saved && saved.isSetupComplete) {
          const days = calcDaysLeft(saved.examDate);
          const refreshed = { ...saved, chapters: buildRoadmap(saved.chapters, days) };
          setState(refreshed); await saveState(refreshed);
        } else {
          setState(emptyState());
        }
      } catch { if (!cancelled) setError('Failed to load your study data.'); }
      finally { if (!cancelled) setIsLoading(false); }
    })();
    return () => { cancelled = true; };
  }, []);

  const setupRoadmap = useCallback(async (params: SetupParams) => {
    const days = calcDaysLeft(params.examDate);
    const selectedSet = new Set(params.selectedChapterIds);
    const source: SyllabusChapter[] = params.selectedChapterIds.length > 0
      ? FULL_SYLLABUS.filter(c => selectedSet.has(c.id))
      : FULL_SYLLABUS; // fallback: full syllabus if nothing selected

    const rawChapters: Chapter[] = source.map(c => ({
      id: c.id, title: c.title, subject: c.subject, durationMinutes: DEFAULT_DURATION, isCompleted: false,
    }));
    const roadmapped = buildRoadmap(rawChapters, days);

    const newState: PersistedState = {
      isSetupComplete: true, examName: params.examName, examDate: params.examDate,
      examTag: params.examTag, studentName: params.studentName, chapters: roadmapped,
      streak: { currentStreak: 0, longestStreak: 0, lastStudyDate: '', weeklyActivity: [false,false,false,false,false,false,false] },
    };
    setState(newState); await saveState(newState);
  }, []);

  const resetSetup = useCallback(async () => { await clearState(); setState(emptyState()); }, []);

  const toggleTask = useCallback(async (taskId: string) => {
    const current = ref.current; if (!current) return;
    const today = todayISO();
    const updated = current.chapters.map(c => c.id === taskId
      ? { ...c, isCompleted: !c.isCompleted, completedDate: !c.isCompleted ? today : undefined }
      : c);
    const todayTasks = updated.filter(c => c.scheduledDate === today);
    const allDone = todayTasks.length > 0 && todayTasks.every(c => c.isCompleted);
    const streak = allDone ? updateStreak(current.streak, today) : current.streak;
    const newState = { ...current, chapters: updated, streak };
    setState(newState); await saveState(newState);
  }, []);

  const refresh = useCallback(() => {
    const current = ref.current; if (!current || !current.isSetupComplete) return;
    const days = calcDaysLeft(current.examDate);
    const refreshed = { ...current, chapters: buildRoadmap(current.chapters, days) };
    setState(refreshed); saveState(refreshed);
  }, []);

  const getSubjectTree = useCallback((subject: Subject) => {
    const current = ref.current;
    const chapters = current?.chapters.filter(c => c.subject === subject) ?? [];
    const asSyllabus: SyllabusChapter[] = chapters.map(c => ({ id: c.id, title: c.title, subject: c.subject }));
    return { nodes: groupIntoNodes(asSyllabus), chapters };
  }, []);

  const getSevenDaySchedule = useCallback(() => {
    const current = ref.current;
    return buildSevenDaySchedule(current?.chapters ?? []);
  }, []);

  const data: DashboardData | null = state && state.isSetupComplete ? (() => {
    const { chapters, examDate, examName, examTag, studentName, streak } = state;
    const mission = buildTodayMission(chapters);
    return {
      studentName,
      overallSyllabusCompletion: calcOverallCompletion(chapters),
      exam: { examName, examDate, daysLeft: calcDaysLeft(examDate), tag: examTag },
      mission,
      subjects: calcSubjectProgress(chapters),
      upcomingRevisions: buildUpcomingRevisions(chapters),
      streak: { currentStreak: streak.currentStreak, longestStreak: streak.longestStreak,
        todayCompleted: mission.tasks.length > 0 && mission.tasks.every(t => t.isCompleted),
        weeklyActivity: streak.weeklyActivity },
    };
  })() : null;

  return {
    data, isLoading, error, isSetupComplete: state?.isSetupComplete ?? false,
    chapters: state?.chapters ?? [], examDate: state?.examDate ?? '',
    toggleTask, setupRoadmap, resetSetup, refresh, getSubjectTree, getSevenDaySchedule,
  };
}