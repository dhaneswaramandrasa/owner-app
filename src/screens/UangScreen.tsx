import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppHeader } from '@/components/common/AppHeader';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { WalletBalanceCard } from '@/components/uang/WalletBalanceCard';
import { MoneyOnTheWayCard } from '@/components/uang/MoneyOnTheWayCard';
import { SettlementCard } from '@/components/uang/SettlementCard';
import { SubscriptionCard } from '@/components/uang/SubscriptionCard';
import { useWallet } from '@/hooks/useWallet';
import { colors } from '@/theme/colors';

export const UangScreen: React.FC = () => {
  const { data, isLoading, isError, refetch } = useWallet();

  return (
    <View style={styles.container}>
      <AppHeader />
      {isLoading && <LoadingSkeleton />}
      {isError && (
        <ErrorState
          message="Gagal memuat data dompet. Silakan coba lagi."
          onRetry={refetch}
        />
      )}
      {data && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <WalletBalanceCard data={data} />
          <MoneyOnTheWayCard data={data} />
          <SettlementCard />
          <SubscriptionCard data={data} />
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 16,
  },
});
