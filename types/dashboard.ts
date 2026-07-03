// types/dashboard.ts
// Single source of truth for all data shapes used across the Home Screen.
// Keeping types here means screens and components never define their own inline interfaces,
// making refactoring and future API integration trivial.

export type Subject = 'Physics' | 'Chemistry' | 'Mathematics';

export interface ExamCountdown {
  examName: string;
  examDate: string; // ISO 8601 date string
  daysLeft: number;
  tag?: string; // e.g. "JEE Main", "NEET", "UPSC"
}

export interface TaskItem {
  id: string;
  title: string;
  subject: Subject;
  durationMinutes: number;
  isCompleted: boolean;
}

export interface TodayMission {
  tasks: TaskItem[];
  totalEstimatedMinutes: number;
  completedTasks: number;
}

export interface SubjectProgress {
  subject: Subject;
  completionPercent: number;    // 0–100: how much syllabus is done
  confidencePercent: number;    // 0–100: self-rated mastery
  nextRevisionDate?: string;    // ISO date string
  color: string;                // Accent color for this subject's card
  icon: string;                 // Emoji or icon name
}

export interface RevisionItem {
  id: string;
  topic: string;
  subject: Subject;
  scheduledDate: string; // ISO date string
  daysUntil: number;
  isUrgent: boolean; // e.g. due today or tomorrow
}

export interface StudyStreak {
  currentStreak: number;       // days
  longestStreak: number;       // days
  todayCompleted: boolean;
  weeklyActivity: boolean[];   // 7 booleans, index 0 = Monday
}

export interface DashboardData {
  studentName: string;
  overallSyllabusCompletion: number; // 0–100
  exam: ExamCountdown;
  mission: TodayMission;
  subjects: SubjectProgress[];
  upcomingRevisions: RevisionItem[];
  streak: StudyStreak;
}