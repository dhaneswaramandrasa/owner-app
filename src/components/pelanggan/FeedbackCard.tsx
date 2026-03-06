import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FeedbackItem } from '@/types/api.types';
import { colors } from '@/theme/colors';

interface Props {
  item: FeedbackItem;
}

const Stars: React.FC<{ rating: number }> = ({ rating }) => (
  <View style={styles.starsRow}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Text key={i} style={[styles.star, { color: i <= rating ? '#FBBF24' : '#D1D5DB' }]}>
        ★
      </Text>
    ))}
  </View>
);

export const FeedbackCard: React.FC<Props> = ({ item }) => {
  const isLowRating = item.rating <= 2;

  return (
    <View style={[styles.card, isLowRating && styles.lowRatingCard]}>
      <Stars rating={item.rating} />
      <Text style={styles.reviewText}>"{item.text}"</Text>
      <Text style={styles.customerName}>— {item.customerName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  lowRatingCard: {
    borderLeftWidth: 3,
    borderLeftColor: colors.warning,
  },
  starsRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  star: {
    fontSize: 16,
    marginRight: 2,
  },
  reviewText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginBottom: 6,
    lineHeight: 20,
  },
  customerName: {
    fontSize: 12,
    color: colors.textMuted,
  },
});
