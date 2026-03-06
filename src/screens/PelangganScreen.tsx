import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { AppHeader } from '@/components/common/AppHeader';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { RepeatRateCard } from '@/components/pelanggan/RepeatRateCard';
import { FeedbackCard } from '@/components/pelanggan/FeedbackCard';
import { VIPAlertCard } from '@/components/pelanggan/VIPAlertCard';
import { useCustomerInsights } from '@/hooks/useCustomers';
import { colors } from '@/theme/colors';

export const PelangganScreen: React.FC = () => {
  const { data, isLoading, isError, refetch } = useCustomerInsights();

  return (
    <View style={styles.container}>
      <AppHeader />
      {isLoading && <LoadingSkeleton />}
      {isError && (
        <ErrorState
          message="Gagal memuat data pelanggan. Silakan coba lagi."
          onRetry={refetch}
        />
      )}
      {data && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <RepeatRateCard data={data} />

          {data.vipVisit && (
            <View style={styles.section}>
              <VIPAlertCard data={data.vipVisit} />
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ulasan Terbaru</Text>
            {data.feedback.map((item) => (
              <FeedbackCard key={item.id} item={item} />
            ))}
          </View>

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
  section: {
    marginHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  bottomPadding: {
    height: 16,
  },
});
