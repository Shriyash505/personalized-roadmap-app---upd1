// constants/mockData.ts
// Isolated static data for Milestone 1.
// When the API layer is built (Milestone 2+), this file is simply replaced
// by real data hooks — no component changes required.

import { DashboardData } from '../types/dashboard';
import { Colors } from './colors';

export const MOCK_DASHBOARD: DashboardData = {
  studentName: 'Sirik',
  overallSyllabusCompletion: 38,

  exam: {
    examName: 'JEE Main',
    examDate: '2026-01-15',
    daysLeft: 183,
    tag: 'Engineering Entrance',
  },

  mission: {
    completedTasks: 2,
    totalEstimatedMinutes: 185,
    tasks: [
      {
        id: 't1',
        title: 'Newton\'s Laws of Motion',
        subject: 'Physics',
        durationMinutes: 45,
        isCompleted: true,
      },
      {
        id: 't2',
        title: 'Chemical Bonding — VSEPR Theory',
        subject: 'Chemistry',
        durationMinutes: 50,
        isCompleted: true,
      },
      {
        id: 't3',
        title: 'Integral Calculus — Part 2',
        subject: 'Mathematics',
        durationMinutes: 60,
        isCompleted: false,
      },
      {
        id: 't4',
        title: 'Thermodynamics Revision',
        subject: 'Physics',
        durationMinutes: 30,
        isCompleted: false,
      },
    ],
  },

  subjects: [
    {
      subject: 'Physics',
      completionPercent: 42,
      confidencePercent: 58,
      nextRevisionDate: '2025-07-03',
      color: Colors.physics,
      icon: '⚛️',
    },
    {
      subject: 'Chemistry',
      completionPercent: 35,
      confidencePercent: 47,
      nextRevisionDate: '2025-07-01',
      color: Colors.chemistry,
      icon: '🧪',
    },
    {
      subject: 'Mathematics',
      completionPercent: 51,
      confidencePercent: 63,
      nextRevisionDate: '2025-07-05',
      color: Colors.mathematics,
      icon: '📐',
    },
  ],

  upcomingRevisions: [
    {
      id: 'r1',
      topic: 'Chemical Bonding',
      subject: 'Chemistry',
      scheduledDate: '2025-07-01',
      daysUntil: 1,
      isUrgent: true,
    },
    {
      id: 'r2',
      topic: 'Kinematics',
      subject: 'Physics',
      scheduledDate: '2025-07-03',
      daysUntil: 3,
      isUrgent: false,
    },
    {
      id: 'r3',
      topic: 'Limits & Continuity',
      subject: 'Mathematics',
      scheduledDate: '2025-07-05',
      daysUntil: 5,
      isUrgent: false,
    },
  ],

  streak: {
    currentStreak: 14,
    longestStreak: 21,
    todayCompleted: false,
    weeklyActivity: [true, true, true, true, true, false, false], // Mon–Sun
  },
};