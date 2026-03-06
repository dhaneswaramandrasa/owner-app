import { StoreHealthData } from '@/types/api.types';
import { mockStoreHealth } from './__mocks__';
import { apiClient } from './client';
import { ENDPOINTS } from './endpoints';

const USE_MOCK = true;

export const storesApi = {
  getHealth: async (): Promise<StoreHealthData> => {
    if (USE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return mockStoreHealth;
    }
    const { data } = await apiClient.get(ENDPOINTS.stores.health);
    return data.data;
  },
};
