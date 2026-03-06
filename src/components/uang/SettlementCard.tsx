import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';

export const SettlementCard: React.FC = () => (
  <View style={styles.container}>
    <View style={styles.headerRow}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🛡️</Text>
      </View>
      <Text style={styles.title}>Smart Settlement Aktif</Text>
    </View>
    <Text style={styles.description}>
      Transaksi akhir pekan digabungkan untuk mengoptimalkan biaya. Settlement dijadwalkan secara otomatis.
    </Text>
    <Text style={styles.link}>Dioptimalkan oleh Trustera</Text>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.iconBgPurple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  link: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
  },
});
