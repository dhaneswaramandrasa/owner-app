import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TodaySalesData } from '@/types/api.types';
import { formatIDR } from '@/utils/currency';
import { colors } from '@/theme/colors';

interface Props {
  data: TodaySalesData;
}

export const SalesHeroCard: React.FC<Props> = ({ data }) => {
  const isUp = data.deltaDirection === 'up';

  return (
    <LinearGradient
      colors={['#4A3FD4', '#3D2DB5']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Text style={styles.label}>Total Penjualan Hari Ini</Text>
      <Text style={styles.value}>{formatIDR(data.totalSales)}</Text>
      <View style={styles.deltaRow}>
        <Text style={styles.deltaArrow}>{isUp ? '↑' : '↓'}</Text>
        <Text style={styles.deltaText}>
          {isUp ? '+' : '-'}{data.deltaPercent}% vs kemarin (jam yang sama)
        </Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
  },
  label: {
    color: colors.textWhite,
    fontSize: 14,
    marginBottom: 6,
  },
  value: {
    color: colors.textWhite,
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 10,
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
