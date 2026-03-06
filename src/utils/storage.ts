import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  TOKEN: '@owner_app/token',
  MERCHANT: '@owner_app/merchant',
  BIOMETRIC: '@owner_app/biometric',
  ONBOARDING_DONE: '@owner_app/onboarding_done',
};

export const storage = {
  getToken: () => AsyncStorage.getItem(KEYS.TOKEN),
  setToken: (token: string) => AsyncStorage.setItem(KEYS.TOKEN, token),
  removeToken: () => AsyncStorage.removeItem(KEYS.TOKEN),

  getMerchant: async () => {
    const val = await AsyncStorage.getItem(KEYS.MERCHANT);
    return val ? JSON.parse(val) : null;
  },
  setMerchant: (merchant: object) =>
    AsyncStorage.setItem(KEYS.MERCHANT, JSON.stringify(merchant)),
  removeMerchant: () => AsyncStorage.removeItem(KEYS.MERCHANT),

  getBiometric: async () => {
    const val = await AsyncStorage.getItem(KEYS.BIOMETRIC);
    return val === 'true';
  },
  setBiometric: (enabled: boolean) =>
    AsyncStorage.setItem(KEYS.BIOMETRIC, String(enabled)),

  getOnboardingDone: async () => {
    const val = await AsyncStorage.getItem(KEYS.ONBOARDING_DONE);
    return val === 'true';
  },
  setOnboardingDone: () =>
    AsyncStorage.setItem(KEYS.ONBOARDING_DONE, 'true'),

  clearAll: () => AsyncStorage.multiRemove(Object.values(KEYS)),
};
