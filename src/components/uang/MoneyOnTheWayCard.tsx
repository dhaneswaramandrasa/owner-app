import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WalletData } from '@/types/api.types';
import { formatIDR } from '@/utils/currency';
import { colors } from '@/theme/colors';
import { Card } from '@/components/common/Card';

interface Props {
  data: WalletData;
}

export const MoneyOnTheWayCard: React.FC<Props> = ({ data }) => (
  <Card style={styles.card}>
    <View style={styles.headerRow}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🕐</Text>
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Dana Dalam Perjalanan</Text>
        <Text style={styles.subtitle}>Kamu tidak perlu melakukan apa pun.</Text>
      </View>
    </View>
    <View style={styles.divider} />
    <View style={styles.row}>
      <Text style={styles.rowLabel}>Dalam Transit (Hari Ini)</Text>
      <Text style={styles.rowValue}>{formatIDR(data.inTransit)}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.rowLabel}>Tertunda (T+1)</Text>
      <Text style={styles.rowValue}>{formatIDR(data.pending)}</Text>
    </View>
  </Card>
);

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceLightYellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rowLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  rowValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
