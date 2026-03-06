import { TodaySalesData } from '@/types/api.types';
import { mockTodaySales } from './__mocks__';
import { apiClient } from './client';
import { ENDPOINTS } from './endpoints';

const USE_MOCK = true;

export const dashboardApi = {
  getToday: async (): Promise<TodaySalesData> => {
    if (USE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return mockTodaySales;
    }
    const { data } = await apiClient.get(ENDPOINTS.dashboard.today);
    return data.data;
  },
};
