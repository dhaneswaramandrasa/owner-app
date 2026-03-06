import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { AppHeader } from '@/components/common/AppHeader';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { OutletCard } from '@/components/tim-toko/OutletCard';
import { useStoreHealth } from '@/hooks/useStores';
import { colors } from '@/theme/colors';

export const TimTokoScreen: React.FC = () => {
  const { data, isLoading, isError, refetch } = useStoreHealth();

  return (
    <View style={styles.container}>
      <AppHeader />
      {isLoading && <LoadingSkeleton />}
      {isError && (
        <ErrorState
          message="Gagal memuat status outlet. Silakan coba lagi."
          onRetry={refetch}
        />
      )}
      {data && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Kesehatan Outlet</Text>
          {data.outlets.map((outlet) => (
            <OutletCard key={outlet.id} outlet={outlet} />
          ))}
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
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  bottomPadding: {
    height: 16,
  },
});
