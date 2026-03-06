import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';

type BadgeVariant = 'open' | 'closed' | 'online' | 'offline';

interface BadgeProps {
  variant: BadgeVariant;
}

const BADGE_CONFIG: Record<BadgeVariant, { bg: string; text: string; label: string; dot: string }> = {
  open: { bg: colors.surfaceGreen, text: colors.successDark, label: 'Buka', dot: colors.successDark },
  closed: { bg: '#F3F4F6', text: colors.textSecondary, label: 'Tutup', dot: colors.textMuted },
  online: { bg: '#CCFBF1', text: '#0D9488', label: 'Online', dot: '#0D9488' },
  offline: { bg: colors.surfaceLightYellow, text: colors.warningDark, label: 'Offline', dot: colors.warning },
};

export const Badge: React.FC<BadgeProps> = ({ variant }) => {
  const config = BADGE_CONFIG[variant];

  return (
    <View style={[styles.container, { backgroundColor: config.bg }]}>
      <View style={[styles.dot, { backgroundColor: config.dot }]} />
      <Text style={[styles.label, { color: config.text }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
