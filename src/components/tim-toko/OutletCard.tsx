import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { OutletData } from '@/types/api.types';
import { colors } from '@/theme/colors';
import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';

interface Props {
  outlet: OutletData;
}

export const OutletCard: React.FC<Props> = ({ outlet }) => {
  const isClosed = outlet.status === 'closed';

  return (
    <Card style={[styles.card, isClosed && styles.closedCard]}>
      <View style={styles.topRow}>
        <Text style={[styles.outletName, isClosed && styles.closedText]}>{outlet.name}</Text>
        <View style={styles.badgesRow}>
          <Badge variant={outlet.isOpen ? 'open' : 'closed'} />
          {!isClosed && <Badge variant={outlet.isOnline ? 'online' : 'offline'} />}
        </View>
      </View>

      <Text style={[styles.manager, isClosed && styles.closedText]}>
        Manager Piket: {outlet.managerOnDuty}
      </Text>

      {outlet.status === 'good' && (
        <View style={[styles.statusBar, styles.statusGood]}>
          <Text style={styles.statusDot}>●</Text>
          <Text style={styles.statusTextGood}>Semua sistem berjalan normal</Text>
        </View>
      )}

      {outlet.status === 'warning' && (
        <View style={[styles.statusBar, styles.statusWarning]}>
          <Text style={styles.warningIcon}>⚠</Text>
          <View>
            <Text style={styles.statusTextWarning}>{outlet.statusMessage}</Text>
            {outlet.statusDetail && (
              <Text style={styles.statusDetailWarning}>{outlet.statusDetail}</Text>
            )}
          </View>
        </View>
      )}

      {outlet.status === 'closed' && (
        <View style={[styles.statusBar, styles.statusClosed]}>
          <Text style={styles.closedStatusText}>● Buka besok pukul {outlet.opensAt}</Text>
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
  },
  closedCard: {
    opacity: 0.7,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  outletName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  closedText: {
    color: colors.textSecondary,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  manager: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderRadius: 8,
    padding: 10,
  },
  statusGood: {
    backgroundColor: colors.surfaceGreen,
  },
  statusWarning: {
    backgroundColor: colors.surfaceLightYellow,
  },
  statusClosed: {
    backgroundColor: '#F3F4F6',
  },
  statusDot: {
    color: colors.successDark,
    fontSize: 14,
    marginTop: 1,
  },
  statusTextGood: {
    color: colors.successDark,
    fontSize: 13,
    fontWeight: '500',
  },
  warningIcon: {
    color: colors.warningDark,
    fontSize: 14,
    marginTop: 1,
  },
  statusTextWarning: {
    color: colors.warningDark,
    fontSize: 14,
    fontWeight: '700',
  },
  statusDetailWarning: {
    color: colors.warningDark,
    fontSize: 13,
    marginTop: 2,
  },
  closedStatusText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
});
