// app/(tabs)/index.tsx — Milestone 4
//
// Layout changes from M3:
//   1. StreakCard moved UP — directly below Greeting
//   2. SubjectCards now open SubjectTreeScreen overlay on tap
//   3. "See All" on Revisions opens SevenDayView instead of doing nothing
//   4. Bottom nav tabs switch between Home/Planner/Revision/Profile views
//   5. MissionCard no longer shows time metrics (removed in MissionCard.tsx)
//   6. Double bottom nav from Expo template is resolved (template tab bar hidden)

import React, { useState } from 'react';
import {
  Alert, RefreshControl, ScrollView, StatusBar,
  StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBar, TabId } from '../../components/BottomTabBar';
import { CountdownCard } from '../../components/CountdownCard';
import { Greeting } from '../../components/Greeting';
import { LoadingScreen } from '../../components/LoadingScreen';
import { MissionCard } from '../../components/MissionCard';
import { OverallProgress } from '../../components/OverallProgress';
import { QuickAction, QuickActions } from '../../components/QuickActions';
import { RevisionCard } from '../../components/RevisionCard';
import { SectionTitle } from '../../components/SectionTitle';
import { SetupScreen } from '../../components/SetupScreen';
import { SevenDayView } from '../../components/SevenDayView';
import { StreakCard } from '../../components/StreakCard';
import { SubjectCard } from '../../components/SubjectCard';
import { SubjectTreeScreen } from '../../components/SubjectTreeScreen';
import { Colors } from '../../constants/colors';
import { FontSize, FontWeight, Spacing } from '../../constants/spacing';
import { useDashboard } from '../../hooks/useDashboard';
import { useGreeting } from '../../hooks/useGreeting';
import { SubjectProgress } from '../../types/dashboard';

// ── Placeholder screens for non-Home tabs ─────────────────────────────────

function PlaceholderScreen({ label, icon }: { label: string; icon: string }) {
  return (
    <View style={ph.container}>
      <Text style={ph.icon}>{icon}</Text>
      <Text style={ph.label}>{label}</Text>
      <Text style={ph.sub}>Coming in Milestone 5</Text>
    </View>
  );
}
const ph = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.bgBase, gap: Spacing.md },
  icon: { fontSize: 48 },
  label: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.textPrimary },
  sub: { fontSize: FontSize.base, color: Colors.textMuted },
});

// ── Main HomeScreen ────────────────────────────────────────────────────────

export default function HomeScreen() {
  const { data, isLoading, isSetupComplete, refresh, setupRoadmap, resetSetup, toggleTask, getSubjectTree, getSevenDaySchedule } = useDashboard();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [treeSubject, setTreeSubject] = useState<SubjectProgress | null>(null);
  const [showSevenDay, setShowSevenDay] = useState(false);

  const { greeting } = useGreeting(data?.studentName ?? '');

  const handleRefresh = () => {
    setRefreshing(true);
    refresh();
    setTimeout(() => setRefreshing(false), 800);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset StudyOS',
      'This will clear your exam, syllabus, and all progress. Are you sure?',
      [{ text: 'Cancel', style: 'cancel' }, { text: 'Reset', style: 'destructive', onPress: resetSetup }]
    );
  };

  const handleSubjectPress = (subject: SubjectProgress) => setTreeSubject(subject);

  const quickActions: QuickAction[] = [
    { id: 'study',    label: 'Start\nStudying', icon: '▶️', color: Colors.accentPrimary, onPress: () => {} },
    { id: 'notes',    label: 'Add\nNotes',      icon: '📝', color: Colors.physics,       onPress: () => {} },
    { id: 'planner',  label: 'Planner',          icon: '📅', color: Colors.mathematics,   onPress: () => setActiveTab('planner') },
    { id: 'revision', label: 'Revision',          icon: '🔁', color: Colors.chemistry,     onPress: () => setActiveTab('revision') },
  ];

  // ── Loading ──────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <SafeAreaView style={s.safe} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor={Colors.bgBase} />
        <LoadingScreen />
      </SafeAreaView>
    );
  }

  // ── Setup flow ───────────────────────────────────────────────────────────
  if (!isSetupComplete) {
    return <SetupScreen onComplete={setupRoadmap} />;
  }

  if (!data) return null;

  // ── Skill tree overlay ───────────────────────────────────────────────────
  const treeData = treeSubject ? getSubjectTree(treeSubject.subject) : null;

  // ── 7-day schedule overlay ───────────────────────────────────────────────
  const sevenDayData = getSevenDaySchedule();

  // ── Tab content ──────────────────────────────────────────────────────────
  const renderTabContent = () => {
    if (activeTab === 'planner')  return <PlaceholderScreen label="Planner"  icon="📅" />;
    if (activeTab === 'revision') return <PlaceholderScreen label="Revision" icon="🔁" />;
    if (activeTab === 'profile')  return <PlaceholderScreen label="Profile"  icon="👤" />;

    // ── HOME tab ──────────────────────────────────────────────────────────
    return (
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={Colors.accentPrimary} colors={[Colors.accentPrimary]} />}
      >
        {/* 1. Greeting */}
        <Greeting greeting={greeting} subtitle="Here's your study briefing for today." />

        {/* 2. Streak — moved to top directly below greeting */}
        <StreakCard streak={data.streak} />

        {/* 3. Exam Countdown */}
        <CountdownCard exam={data.exam} />

        {/* 4. Today's Mission (no time metrics) */}
        <SectionTitle title="Today's Mission" paddingTop={Spacing.xxl} />
        <MissionCard mission={data.mission} onToggleTask={toggleTask} />

        {/* 5. Overall Progress */}
        <OverallProgress completionPercent={data.overallSyllabusCompletion} />

        {/* 6. Subject Cards — tap opens Skill Tree */}
        <SectionTitle title="Subjects" onSeeAll={() => {}} paddingTop={Spacing.xs} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.hScrollContainer} contentContainerStyle={s.hScroll}>
          {data.subjects.map(subject => (
            <TouchableOpacity key={subject.subject} onPress={() => handleSubjectPress(subject)} activeOpacity={0.8}>
              <SubjectCard subject={subject} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 7. Upcoming Revisions — "See All" opens 7-day view */}
        <SectionTitle title="Upcoming Revisions" onSeeAll={() => setShowSevenDay(true)} />
        <RevisionCard revisions={data.upcomingRevisions} />

        {/* 8. Quick Actions */}
        <QuickActions actions={quickActions} />

        <View style={s.bottomSpacer} />
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={s.safe} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bgBase} />
      <View style={s.screen}>

        {/* Top bar */}
        <View style={s.topBar}>
          <Text style={s.appBrand}>StudyOS</Text>
          <TouchableOpacity onPress={handleReset} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={s.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Tab content */}
        <View style={{ flex: 1 }}>
          {renderTabContent()}
        </View>

        {/* Bottom tab bar */}
        <BottomTabBar activeTab={activeTab} onTabPress={setActiveTab} />
      </View>

      {/* Skill tree overlay */}
      {treeSubject && treeData && (
        <SubjectTreeScreen
          visible={!!treeSubject}
          subject={treeSubject.subject}
          chapters={treeData.chapters}
          onClose={() => setTreeSubject(null)}
        />
      )}

      {/* 7-day schedule overlay */}
      {showSevenDay && (
        <View style={StyleSheet.absoluteFill}>
          <SevenDayView days={sevenDayData} onClose={() => setShowSevenDay(false)} />
        </View>
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bgBase },
  screen: { flex: 1, backgroundColor: Colors.bgBase },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.base, paddingTop: Spacing.sm, paddingBottom: Spacing.xs },
  appBrand: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.accentPrimary, letterSpacing: 2, textTransform: 'uppercase' },
  settingsIcon: { fontSize: FontSize.lg, padding: Spacing.xs },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  hScrollContainer: { marginLeft: Spacing.base },
  hScroll: { paddingRight: Spacing.base, paddingBottom: Spacing.sm },
  bottomSpacer: { height: Spacing.xxl },
});