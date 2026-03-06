import { WalletData } from '@/types/api.types';
import { mockWallet } from './__mocks__';
import { apiClient } from './client';
import { ENDPOINTS } from './endpoints';

const USE_MOCK = true;

export const walletApi = {
  getWallet: async (): Promise<WalletData> => {
    if (USE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return mockWallet;
    }
    const { data } = await apiClient.get(ENDPOINTS.wallet.balance);
    return data.data;
  },
};
