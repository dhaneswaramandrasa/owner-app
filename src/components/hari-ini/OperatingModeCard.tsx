import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TodaySalesData } from '@/types/api.types';
import { colors } from '@/theme/colors';

interface Props {
  data: TodaySalesData;
}

export const OperatingModeCard: React.FC<Props> = ({ data }) => (
  <View style={styles.container}>
    <Text style={styles.label}>Mode Operasional Hari Ini:</Text>
    <Text style={styles.mode}>{data.operatingMode.name}</Text>
    <Text style={styles.description}>Aturan diterapkan otomatis</Text>
    <Text style={styles.link}>Didukung oleh SmartOps™</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceLavender,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 12,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  mode: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  link: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
  },
});
