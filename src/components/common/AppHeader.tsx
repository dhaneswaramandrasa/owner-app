import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme/colors';

export const AppHeader: React.FC = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Olsera Owner App</Text>
      <Text style={styles.subtitle}>SmartOps™ with Trustera</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    color: colors.textWhite,
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.whiteOpacity70,
    fontSize: 13,
    marginTop: 2,
  },
});
