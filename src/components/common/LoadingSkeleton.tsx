import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';

interface SkeletonBoxProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}) => {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { width: width as number, height, borderRadius, opacity },
        style,
      ]}
    />
  );
};

export const LoadingSkeleton: React.FC = () => (
  <View style={styles.container}>
    <SkeletonBox height={160} borderRadius={16} style={styles.heroCard} />
    <View style={styles.row}>
      <SkeletonBox width="48%" height={100} borderRadius={12} />
      <SkeletonBox width="48%" height={100} borderRadius={12} />
    </View>
    <SkeletonBox height={80} borderRadius={12} style={styles.card} />
    <SkeletonBox height={80} borderRadius={12} style={styles.card} />
  </View>
);

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#E5E7EB',
  },
  container: {
    padding: 16,
    gap: 12,
  },
  heroCard: {
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    marginTop: 4,
  },
});
