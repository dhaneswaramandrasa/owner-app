import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { InsightItem } from '@/types/api.types';
import { colors } from '@/theme/colors';

const INSIGHT_CONFIG = {
  safety: {
    bg: colors.surfaceGreen,
    iconBg: colors.iconBgGreen,
    icon: '✅',
    tagColor: colors.success,
    tagLabel: '✓ Keamanan',
  },
  connection: {
    bg: colors.surfaceLightYellow,
    iconBg: colors.iconBgYellow,
    icon: '💡',
    tagColor: colors.warningDark,
    tagLabel: '💡 Koneksi',
  },
  opportunity: {
    bg: colors.surfacePurpleLight,
    iconBg: colors.iconBgPurple,
    icon: '📈',
    tagColor: '#7C3AED',
    tagLabel: '📈 Peluang',
  },
};

interface Props {
  insight: InsightItem;
}

export const InsightCard: React.FC<Props> = ({ insight }) => {
  const config = INSIGHT_CONFIG[insight.type];

  return (
    <View style={[styles.container, { backgroundColor: config.bg }]}>
      <View style={styles.row}>
        <View style={[styles.iconContainer, { backgroundColor: config.iconBg }]}>
          <Text style={styles.icon}>{config.icon}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{insight.title}</Text>
          <Text style={styles.body}>{insight.body}</Text>
          <Text style={[styles.tag, { color: config.tagColor }]}>{config.tagLabel}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  tag: {
    fontSize: 13,
    fontWeight: '600',
  },
});
