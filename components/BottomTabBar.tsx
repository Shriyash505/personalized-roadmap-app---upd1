// components/BottomTabBar.tsx — Milestone 4
// Proper icon shapes matching image_7e0d3d.png reference:
// Home (house), Planner (calendar), Revision (cycle arrows), Profile (person)

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { Colors } from '../constants/colors';
import { BorderRadius, FontSize, FontWeight, Spacing } from '../constants/spacing';

export type TabId = 'home' | 'planner' | 'revision' | 'profile';

function HomeIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z" stroke={color} strokeWidth={1.8} fill="none" />
    </Svg>
  );
}
function PlannerIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke={color} strokeWidth={1.8} fill="none" />
      <Line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth={1.8} />
      <Line x1="8" y1="2" x2="8" y2="6" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Line x1="16" y1="2" x2="16" y2="6" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Rect x="7" y="13" width="3" height="3" rx="0.5" fill={color} />
      <Rect x="11" y="13" width="3" height="3" rx="0.5" fill={color} />
    </Svg>
  );
}
function RevisionIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M1 4V10H7" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M23 20V14H17" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10M23 14L18.36 18.36A9 9 0 0 1 3.51 15" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
function ProfileIcon({ color }: { color: string }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" stroke={color} strokeWidth={1.8} fill="none" />
      <Path d="M4 20C4 17 7.58 14 12 14C16.42 14 20 17 20 20" stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

interface Props { activeTab: TabId; onTabPress: (tab: TabId) => void; }

const TABS: { id: TabId; label: string; Icon: React.FC<{ color: string }> }[] = [
  { id: 'home',     label: 'Home',     Icon: HomeIcon    },
  { id: 'planner',  label: 'Planner',  Icon: PlannerIcon },
  { id: 'revision', label: 'Revision', Icon: RevisionIcon },
  { id: 'profile',  label: 'Profile',  Icon: ProfileIcon },
];

export function BottomTabBar({ activeTab, onTabPress }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[s.container, { paddingBottom: Math.max(insets.bottom, Spacing.md) }]}>
      {TABS.map(({ id, label, Icon }) => {
        const active = activeTab === id;
        const color = active ? Colors.accentPrimary : Colors.textMuted;
        return (
          <TouchableOpacity key={id} style={s.tab} onPress={() => onTabPress(id)} activeOpacity={0.7}>
            {active && <View style={s.activeBar} />}
            <Icon color={color} />
            <Text style={[s.label, { color }]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flexDirection: 'row', backgroundColor: Colors.bgSurface, borderTopWidth: 1, borderTopColor: Colors.borderDefault, paddingTop: Spacing.sm },
  tab: { flex: 1, alignItems: 'center', paddingVertical: Spacing.xs, position: 'relative', gap: 3 },
  activeBar: { position: 'absolute', top: -Spacing.sm, width: 32, height: 3, borderRadius: BorderRadius.full, backgroundColor: Colors.accentPrimary },
  label: { fontSize: FontSize.xs - 1, fontWeight: FontWeight.medium, letterSpacing: 0.2 },
});