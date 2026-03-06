import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TodaySalesData } from '@/types/api.types';
import { colors } from '@/theme/colors';
import { Card } from '@/components/common/Card';

interface Props {
  data: TodaySalesData;
}

export const TopItemCard: React.FC<Props> = ({ data }) => (
  <Card style={styles.card}>
    <View style={styles.row}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🔥</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.label}>Item Terlaris Hari Ini</Text>
        <Text style={styles.itemName}>{data.topItem.name}</Text>
        <Text style={styles.soldCount}>{data.topItem.sold} terjual</Text>
      </View>
    </View>
  </Card>
);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.iconBgOrange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  soldCount: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
