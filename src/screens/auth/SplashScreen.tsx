import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';

interface Props {
  navigation: StackNavigationProp<any>;
}

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const initialize = useAuthStore((s) => s.initialize);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const scale = new Animated.Value(0.8);
  const opacity = new Animated.Value(0);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    const bootstrap = async () => {
      await initialize();
      setTimeout(() => {
        if (isAuthenticated) {
          navigation.replace('Main');
        } else {
          navigation.replace('Onboarding');
        }
      }, 1800);
    };

    bootstrap();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, { transform: [{ scale }], opacity }]}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>O</Text>
        </View>
        <Text style={styles.appName}>Olsera Owner</Text>
        <Text style={styles.tagline}>SmartOps™ with Trustera</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.textWhite,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.primary,
  },
  appName: {
    color: colors.textWhite,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  tagline: {
    color: colors.whiteOpacity70,
    fontSize: 15,
  },
});
