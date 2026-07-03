// components/SectionTitle.tsx
// Reusable section header with an optional "See All" CTA link.
// Prevents copy-pasting of header styles across the screen.

import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Colors } from '../constants/colors';
import { FontSize, FontWeight, Spacing } from '../constants/spacing';

interface SectionTitleProps {
  title: string;
  onSeeAll?: () => void;
  paddingTop?: number;
}

export function SectionTitle({
  title,
  onSeeAll,
  paddingTop = Spacing.xxl,
}: SectionTitleProps) {
  return (
    <View style={[styles.container, { paddingTop }]}>
      <Text style={styles.title}>{title}</Text>
      {onSeeAll ? (
        <TouchableOpacity onPress={onSeeAll} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.3,
  },
  seeAll: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.accentPrimary,
  },
});