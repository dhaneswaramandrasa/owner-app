import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { WalletData } from '@/types/api.types';
import { formatIDR } from '@/utils/currency';
import { colors } from '@/theme/colors';

interface Props {
  data: WalletData;
}

export const WalletBalanceCard: React.FC<Props> = ({ data }) => (
  <View style={styles.container}>
    <Text style={styles.label}>Dompet Trustera Saya</Text>
    <Text style={styles.balance}>{formatIDR(data.balance)}</Text>
    <TouchableOpacity
      style={styles.topUpButton}
      onPress={() => Alert.alert('Top Up', 'Fitur top up akan segera hadir.')}
      activeOpacity={0.8}
    >
      <Text style={styles.topUpText}>⬆ Top Up</Text>
    </TouchableOpacity>
    <Text style={styles.footer}>Dana dijamin oleh mitra berlisensi</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.panelGreen,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
  },
  label: {
    color: colors.textWhite,
    fontSize: 13,
    marginBottom: 8,
  },
  balance: {
    color: colors.textWhite,
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 16,
  },
  topUpButton: {
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderColor: colors.textWhite,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 14,
  },
  topUpText: {
    color: colors.textWhite,
    fontWeight: '600',
    fontSize: 14,
  },
  footer: {
    color: colors.whiteOpacity70,
    fontSize: 12,
  },
});
