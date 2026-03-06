import React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { WalletData } from '@/types/api.types';
import { formatIDR } from '@/utils/currency';
import { formatDateShortID } from '@/utils/date';
import { colors } from '@/theme/colors';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

interface Props {
  data: WalletData;
}

export const SubscriptionCard: React.FC<Props> = ({ data }) => {
  const { subscription } = data;

  return (
    <Card style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📅</Text>
        </View>
        <View>
          <Text style={styles.smallLabel}>Langganan Mendatang</Text>
          <Text style={styles.title}>{subscription.name}</Text>
        </View>
      </View>
      <Text style={styles.dueDate}>Jatuh tempo: {formatDateShortID(subscription.dueDate)}</Text>
      <Text style={styles.amount}>{formatIDR(subscription.amount)}</Text>
      <Button
        label="Perpanjang Sekarang"
        onPress={() => Alert.alert('Perpanjang', 'Fitur perpanjang akan segera hadir.')}
        fullWidth
        style={styles.button}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 24,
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
    backgroundColor: colors.surfaceLavender,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 22,
  },
  smallLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  dueDate: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 16,
  },
  button: {
    backgroundColor: colors.primary,
  },
});
