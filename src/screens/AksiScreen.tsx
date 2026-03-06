import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import { AppHeader } from '@/components/common/AppHeader';
import { LoadingSkeleton } from '@/components/common/LoadingSkeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { InsightCard } from '@/components/aksi/InsightCard';
import { useSeraInsights } from '@/hooks/useSeraInsights';
import { colors } from '@/theme/colors';

export const AksiScreen: React.FC = () => {
  const { data, isLoading, isError, refetch } = useSeraInsights();

  return (
    <View style={styles.container}>
      <AppHeader />
      {isLoading && <LoadingSkeleton />}
      {isError && (
        <ErrorState
          message="Gagal memuat rekomendasi. Silakan coba lagi."
          onRetry={refetch}
        />
      )}
      {data && (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.headerRow}>
              <Text style={styles.sparkle}>✦</Text>
              <Text style={styles.title}>Rekomendasi SERA.AI</Text>
            </View>
            <Text style={styles.subtitle}>Rekomendasi personal kamu untuk hari ini</Text>
          </View>

          {data.insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}

          <View style={styles.disclaimer}>
            <Text style={styles.disclaimerText}>
              Rekomendasi ini dibuat secara otomatis berdasarkan pola bisnis dan ulasan pelanggan kamu.
            </Text>
          </View>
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
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  sparkle: {
    fontSize: 22,
    color: colors.primary,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  disclaimer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  disclaimerText: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
});
