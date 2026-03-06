import { SeraInsightsData } from '@/types/api.types';
import { mockSeraInsights } from './__mocks__';
import { apiClient } from './client';
import { ENDPOINTS } from './endpoints';

const USE_MOCK = true;

export const seraApi = {
  getInsightsToday: async (): Promise<SeraInsightsData> => {
    if (USE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return mockSeraInsights;
    }
    const { data } = await apiClient.get(ENDPOINTS.sera.insightsToday);
    return data.data;
  },
};
