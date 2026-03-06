import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { VIPVisit } from '@/types/api.types';
import { colors } from '@/theme/colors';

interface Props {
  data: VIPVisit;
}

export const VIPAlertCard: React.FC<Props> = ({ data }) => (
  <View style={styles.container}>
    <View style={styles.row}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>👑</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.vipLabel}>KUNJUNGAN VIP HARI INI</Text>
        <Text style={styles.customerName}>{data.customerName} baru saja mengunjungi {data.store}</Text>
        <Text style={styles.detail}>Pelanggan sejak {data.memberSince} • {data.visitCount}+ kunjungan</Text>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceYellow,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.iconBgGolden,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  textContainer: {
    flex: 1,
  },
  vipLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.warningDark,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  customerName: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
    lineHeight: 22,
  },
  detail: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
