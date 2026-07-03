// components/SubjectTreeScreen.tsx
// Cyberpunk-style branching skill tree overlay for a single subject.
// Built entirely with React Native SVG — no external canvas lib needed.
// Layout: central hub node at center, branches left/right to topic nodes,
// each node shows completion state with glowing fill.

import React, { useEffect, useRef, useState } from 'react';
import {
    Animated, Dimensions, Modal, ScrollView, StatusBar,
    StyleSheet, Text, TouchableOpacity, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Line, RadialGradient, Stop } from 'react-native-svg';
import { Colors } from '../constants/colors';
import { BorderRadius, FontSize, FontWeight, Spacing } from '../constants/spacing';
import { Chapter } from '../hooks/useDashboard';
import { Subject } from '../types/dashboard';

const { width: SW, height: SH } = Dimensions.get('window');

const SUBJECT_META: Record<Subject, { color: string; glow: string; icon: string; label: string }> = {
  Physics:     { color: Colors.physics,     glow: '#4ECDC455', icon: '⚛️', label: 'PHYSICS'     },
  Chemistry:   { color: Colors.chemistry,   glow: '#FF6B9D55', icon: '🧪', label: 'CHEMISTRY'   },
  Mathematics: { color: Colors.mathematics, glow: '#F7B73155', icon: '📐', label: 'MATHEMATICS' },
};

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  isCompleted: boolean;
  isPartial: boolean; // some but not all chapters done
  chapterCount: number;
  doneCount: number;
}

// Groups chapters into nodes of ~5 each, lays them out in a branching tree.
// Layout strategy: vertical spine, alternating left/right branches.
function buildTree(chapters: Chapter[], subjectColor: string): { nodes: Node[]; edges: { x1: number; y1: number; x2: number; y2: number }[] } {
  const GROUP_SIZE = 5;
  const groups: Chapter[][] = [];
  for (let i = 0; i < chapters.length; i += GROUP_SIZE) groups.push(chapters.slice(i, i + GROUP_SIZE));

  const CX = SW / 2;
  const NODE_R = 36;
  const V_GAP = 110;
  const H_OFFSET = 130;
  const TOP_OFFSET = 140;

  // Hub node at top-center
  const hubNode: Node = {
    id: 'hub',
    label: chapters[0]?.subject ?? '',
    x: CX, y: TOP_OFFSET,
    isCompleted: chapters.every(c => c.isCompleted),
    isPartial: chapters.some(c => c.isCompleted) && !chapters.every(c => c.isCompleted),
    chapterCount: chapters.length,
    doneCount: chapters.filter(c => c.isCompleted).length,
  };

  const nodes: Node[] = [hubNode];
  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];

  groups.forEach((group, i) => {
    const side = i % 2 === 0 ? -1 : 1; // alternate left / right
    const row = Math.floor(i / 2) + 1;
    const x = CX + side * H_OFFSET;
    const y = TOP_OFFSET + row * V_GAP;
    const doneCount = group.filter(c => c.isCompleted).length;

    nodes.push({
      id: `node_${i}`,
      label: group[0].title,
      x, y,
      isCompleted: doneCount === group.length,
      isPartial: doneCount > 0 && doneCount < group.length,
      chapterCount: group.length,
      doneCount,
    });

    // Edge from parent: hub for first row, previous same-side node thereafter
    const parentIdx = i < 2 ? 0 : nodes.length - 3;
    const parent = nodes[parentIdx] ?? hubNode;
    edges.push({ x1: parent.x, y1: parent.y, x2: x, y2: y });
  });

  return { nodes, edges };
}

// ── Single skill-tree node (diamond shape via rotated square) ──────────────

function TreeNode({
  node, color, glow, onPress,
}: {
  node: Node; color: string; glow: string; onPress: (n: Node) => void;
}) {
  const pulse = useRef(new Animated.Value(0.7)).current;
  useEffect(() => {
    if (!node.isCompleted) return;
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.7, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, [node.isCompleted]);

  const SIZE = node.id === 'hub' ? 56 : 44;
  const bgColor = node.isCompleted ? color : node.isPartial ? color + '55' : Colors.bgElevated;
  const borderColor = node.isCompleted ? color : node.isPartial ? color : Colors.borderDefault;

  return (
    <TouchableOpacity
      style={[
        st.node,
        {
          left: node.x - SIZE / 2,
          top: node.y - SIZE / 2,
          width: SIZE, height: SIZE,
          borderColor,
          backgroundColor: bgColor,
          transform: [{ rotate: '45deg' }],
        },
      ]}
      onPress={() => onPress(node)}
      activeOpacity={0.75}
    >
      {node.isCompleted && (
        <Animated.View style={[st.glow, { backgroundColor: glow, opacity: pulse, width: SIZE + 20, height: SIZE + 20, left: -10, top: -10 }]} />
      )}
    </TouchableOpacity>
  );
}

// ── Detail tooltip shown when a node is tapped ────────────────────────────

function NodeDetail({ node, color, onClose }: { node: Node; color: string; onClose: () => void }) {
  return (
    <TouchableOpacity style={st.tooltip} activeOpacity={1} onPress={onClose}>
      <View style={[st.tooltipInner, { borderColor: color }]}>
        <Text style={[st.tooltipTitle, { color }]}>{node.label}</Text>
        <Text style={st.tooltipSub}>
          {node.doneCount}/{node.chapterCount} chapters complete
        </Text>
        <View style={st.tooltipBar}>
          <View style={[st.tooltipBarFill, { width: `${Math.round(node.doneCount / node.chapterCount * 100)}%`, backgroundColor: color }]} />
        </View>
        <Text style={st.tooltipHint}>Tap anywhere to close</Text>
      </View>
    </TouchableOpacity>
  );
}

interface Props {
  visible: boolean;
  subject: Subject;
  chapters: Chapter[];
  onClose: () => void;
}

export function SubjectTreeScreen({ visible, subject, chapters, onClose }: Props) {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const meta = SUBJECT_META[subject];
  const { nodes, edges } = buildTree(chapters, meta.color);
  const treeHeight = Math.max(SH * 0.85, (nodes.length * 80) + 200);

  const completedCount = chapters.filter(c => c.isCompleted).length;
  const pct = chapters.length > 0 ? Math.round((completedCount / chapters.length) * 100) : 0;

  return (
    <Modal visible={visible} animationType="slide" transparent={false} statusBarTranslucent>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bgBase} />
      <SafeAreaView style={st.safe} edges={['top']}>
        {/* Header */}
        <View style={st.header}>
          <TouchableOpacity onPress={onClose} style={st.closeBtn}>
            <Text style={[st.closeBtnText, { color: meta.color }]}>✕ Close</Text>
          </TouchableOpacity>
          <View style={st.headerCenter}>
            <Text style={st.headerIcon}>{meta.icon}</Text>
            <Text style={[st.headerLabel, { color: meta.color }]}>{meta.label}</Text>
          </View>
          <View style={st.pctBadge}>
            <Text style={[st.pctText, { color: meta.color }]}>{pct}%</Text>
          </View>
        </View>

        {/* Scanline atmosphere layer */}
        <View style={[st.scanlines, StyleSheet.absoluteFill]} pointerEvents="none" />

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ height: treeHeight }}>
          {/* SVG edges (drawn behind nodes) */}
          <Svg style={StyleSheet.absoluteFill} width={SW} height={treeHeight}>
            <Defs>
              <RadialGradient id="grd" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor={meta.color} stopOpacity="0.8" />
                <Stop offset="100%" stopColor={meta.color} stopOpacity="0" />
              </RadialGradient>
            </Defs>
            {/* Grid atmosphere */}
            {Array.from({ length: Math.floor(treeHeight / 40) }).map((_, i) => (
              <Line key={`h${i}`} x1={0} y1={i * 40} x2={SW} y2={i * 40} stroke={meta.color + '08'} strokeWidth={1} />
            ))}
            {Array.from({ length: Math.floor(SW / 40) }).map((_, i) => (
              <Line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={treeHeight} stroke={meta.color + '08'} strokeWidth={1} />
            ))}
            {/* Branch edges */}
            {edges.map((e, i) => (
              <React.Fragment key={i}>
                <Line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={meta.color + '22'} strokeWidth={2} />
                <Line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={meta.color} strokeWidth={1} strokeDasharray="6 8" />
              </React.Fragment>
            ))}
            {/* Node glow circles (behind the RN touch nodes) */}
            {nodes.map(node =>
              node.isCompleted ? (
                <Circle key={`glow_${node.id}`} cx={node.x} cy={node.y} r={node.id === 'hub' ? 48 : 38} fill={meta.color + '18'} />
              ) : null
            )}
          </Svg>

          {/* Touch nodes (positioned absolutely) */}
          {nodes.map(node => (
            <TreeNode key={node.id} node={node} color={meta.color} glow={meta.glow} onPress={setSelectedNode} />
          ))}

          {/* Node labels (below each node, no rotation) */}
          {nodes.filter(n => n.id !== 'hub').map(node => (
            <View
              key={`lbl_${node.id}`}
              style={[st.nodeLabel, { left: node.x - 70, top: node.y + 30 }]}
              pointerEvents="none"
            >
              <Text style={[st.nodeLabelText, node.isCompleted && { color: meta.color }]} numberOfLines={2}>
                {node.label}
              </Text>
              <Text style={st.nodeLabelSub}>{node.doneCount}/{node.chapterCount}</Text>
            </View>
          ))}

          {/* Hub label */}
          <View style={[st.hubLabel, { top: nodes[0].y + 42, left: SW / 2 - 80 }]} pointerEvents="none">
            <Text style={[st.hubLabelText, { color: meta.color }]}>
              {completedCount} / {chapters.length} done
            </Text>
          </View>
        </ScrollView>

        {/* Detail tooltip overlay */}
        {selectedNode && (
          <NodeDetail node={selectedNode} color={meta.color} onClose={() => setSelectedNode(null)} />
        )}
      </SafeAreaView>
    </Modal>
  );
}

const st = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#080A0F' },
  scanlines: { opacity: 0.03, backgroundColor: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)' as any },

  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.base, paddingVertical: Spacing.lg, borderBottomWidth: 1, borderBottomColor: Colors.borderSubtle },
  closeBtn: { paddingVertical: Spacing.xs, paddingHorizontal: Spacing.sm },
  closeBtnText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, letterSpacing: 0.5 },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  headerIcon: { fontSize: 22 },
  headerLabel: { fontSize: FontSize.base, fontWeight: FontWeight.extrabold, letterSpacing: 2 },
  pctBadge: { minWidth: 48, alignItems: 'flex-end' },
  pctText: { fontSize: FontSize.lg, fontWeight: FontWeight.extrabold, letterSpacing: -0.5 },

  node: { position: 'absolute', borderWidth: 2, borderRadius: BorderRadius.xs, alignItems: 'center', justifyContent: 'center', overflow: 'visible' },
  glow: { position: 'absolute', borderRadius: BorderRadius.sm, opacity: 0.4 },

  nodeLabel: { position: 'absolute', width: 140, alignItems: 'center' },
  nodeLabelText: { fontSize: FontSize.xs, color: Colors.textSecondary, textAlign: 'center', fontWeight: FontWeight.medium },
  nodeLabelSub: { fontSize: FontSize.xs - 1, color: Colors.textMuted, marginTop: 2 },

  hubLabel: { position: 'absolute', width: 160, alignItems: 'center' },
  hubLabelText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, letterSpacing: 0.3 },

  tooltip: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(8,10,15,0.92)', alignItems: 'center', justifyContent: 'center' },
  tooltipInner: { backgroundColor: Colors.bgSurface, borderRadius: BorderRadius.xl, borderWidth: 1.5, padding: Spacing.xxl, width: SW * 0.8, alignItems: 'center' },
  tooltipTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.extrabold, textAlign: 'center', marginBottom: Spacing.sm, letterSpacing: -0.3 },
  tooltipSub: { fontSize: FontSize.base, color: Colors.textSecondary, marginBottom: Spacing.lg },
  tooltipBar: { width: '100%', height: 6, backgroundColor: Colors.bgElevated, borderRadius: BorderRadius.full, overflow: 'hidden', marginBottom: Spacing.lg },
  tooltipBarFill: { height: '100%', borderRadius: BorderRadius.full },
  tooltipHint: { fontSize: FontSize.xs, color: Colors.textMuted },
});