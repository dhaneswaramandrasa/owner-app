import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { TodaySalesData } from '@/types/api.types';
import { formatIDR } from '@/utils/currency';
import { colors } from '@/theme/colors';
import { Card } from '@/components/common/Card';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface Props {
  data: TodaySalesData;
}

export const StatsRow: React.FC<Props> = ({ data }) => (
  <View style={styles.row}>
    <Card style={{ width: CARD_WIDTH }}>
      <Text style={styles.icon}>🛒</Text>
      <Text style={styles.label}>Transaksi</Text>
      <Text style={styles.value}>{data.transactions}</Text>
    </Card>
    <Card style={{ width: CARD_WIDTH }}>
      <Text style={styles.icon}>💰</Text>
      <Text style={styles.label}>Rata-rata Order</Text>
      <Text style={[styles.value, styles.valueSmall]}>{formatIDR(data.avgOrder)}</Text>
    </Card>
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
    gap: 12,
  },
  icon: {
    fontSize: 22,
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  valueSmall: {
    fontSize: 18,
  },
});
