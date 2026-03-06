import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppHeader } from '@/components/common/AppHeader';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { SalesHeroCard } from '@/components/hari-ini/SalesHeroCard';
import { StatsRow } from '@/components/hari-ini/StatsRow';
import { TopItemCard } from '@/components/hari-ini/TopItemCard';
import { OperatingModeCard } from '@/components/hari-ini/OperatingModeCard';
import { useTodaySales } from '@/hooks/useDashboard';
import { colors } from '@/theme/colors';

export const HariIniScreen: React.FC = () => {
  const { data, isLoading, isError, refetch } = useTodaySales();

  return (
    <View style={styles.container}>
      <AppHeader />
      {isLoading && <LoadingSkeleton />}
      {isError && (
        <ErrorState
          message="Gagal memuat data penjualan. Silakan coba lagi."
          onRetry={refetch}
        />
      )}
      {data && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <SalesHeroCard data={data} />
          <StatsRow data={data} />
          <TopItemCard data={data} />
          <OperatingModeCard data={data} />
          <View style={styles.bottomPadding} />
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
  bottomPadding: {
    height: 16,
  },
});
