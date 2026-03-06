import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';

interface Props {
  navigation: StackNavigationProp<any>;
}

type LoginStep = 'phone' | 'otp';

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [step, setStep] = useState<LoginStep>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const otpRef = useRef<TextInput>(null);
  const login = useAuthStore((s) => s.login);

  const handleRequestOTP = async () => {
    if (phone.length < 9) {
      Alert.alert('Nomor Tidak Valid', 'Masukkan nomor HP yang valid.');
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    setStep('otp');
    setTimeout(() => otpRef.current?.focus(), 100);
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      Alert.alert('OTP Tidak Valid', 'Masukkan 6 digit kode OTP.');
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    await login('mock-jwt-token-' + Date.now());
    setIsLoading(false);
    navigation.replace('Main');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>O</Text>
          </View>
          <Text style={styles.title}>Masuk ke Olsera Owner</Text>
          <Text style={styles.subtitle}>
            {step === 'phone'
              ? 'Masukkan nomor HP untuk menerima kode OTP'
              : `Kode OTP dikirim ke +62${phone}`}
          </Text>
        </View>

        <View style={styles.form}>
          {step === 'phone' ? (
            <View>
              <Text style={styles.label}>Nomor HP</Text>
              <View style={styles.phoneRow}>
                <View style={styles.countryCode}>
                  <Text style={styles.countryCodeText}>🇮🇩 +62</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="812-3456-7890"
                  keyboardType="phone-pad"
                  maxLength={13}
                  placeholderTextColor={colors.textMuted}
                />
              </View>
              <TouchableOpacity
                style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
                onPress={handleRequestOTP}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                <Text style={styles.primaryButtonText}>
                  {isLoading ? 'Mengirim OTP...' : 'Kirim OTP'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={styles.label}>Kode OTP (6 digit)</Text>
              <TextInput
                ref={otpRef}
                style={styles.otpInput}
                value={otp}
                onChangeText={setOtp}
                placeholder="123456"
                keyboardType="number-pad"
                maxLength={6}
                placeholderTextColor={colors.textMuted}
              />
              <TouchableOpacity
                style={[styles.primaryButton, isLoading && styles.buttonDisabled]}
                onPress={handleVerifyOTP}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                <Text style={styles.primaryButtonText}>
                  {isLoading ? 'Memverifikasi...' : 'Verifikasi OTP'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.backButton} onPress={() => setStep('phone')}>
                <Text style={styles.backButtonText}>Ubah Nomor HP</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.textWhite,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  countryCode: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 16,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  countryCodeText: {
    fontSize: 15,
    color: colors.textPrimary,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  otpInput: {
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    textAlign: 'center',
    letterSpacing: 8,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    color: colors.textWhite,
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  backButtonText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '500',
  },
});
