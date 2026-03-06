import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CustomerInsightsData } from '@/types/api.types';
import { colors } from '@/theme/colors';

interface Props {
  data: CustomerInsightsData;
}

export const RepeatRateCard: React.FC<Props> = ({ data }) => (
  <View style={styles.container}>
    <Text style={styles.label}>Pelanggan Kembali Minggu Ini</Text>
    <Text style={styles.value}>{data.repeatRatePercent}%</Text>
    <View style={styles.deltaRow}>
      <Text style={styles.deltaArrow}>↑</Text>
      <Text style={styles.deltaText}>dari {data.repeatRatePrevious}%</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.panelPurple,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
  },
  label: {
    color: colors.textWhite,
    fontSize: 14,
    marginBottom: 8,
  },
  value: {
    color: colors.textWhite,
    fontSize: 52,
    fontWeight: '700',
    marginBottom: 8,
  },
  deltaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deltaArrow: {
    color: colors.accentTeal,
    fontSize: 16,
    fontWeight: '700',
  },
  deltaText: {
    color: colors.accentTeal,
    fontSize: 14,
  },
});
