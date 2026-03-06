import { CustomerInsightsData } from '@/types/api.types';
import { mockCustomerInsights } from './__mocks__';
import { apiClient } from './client';
import { ENDPOINTS } from './endpoints';

const USE_MOCK = true;

export const customersApi = {
  getInsights: async (): Promise<CustomerInsightsData> => {
    if (USE_MOCK) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      return mockCustomerInsights;
    }
    const { data } = await apiClient.get(ENDPOINTS.customers.insights);
    return data.data;
  },
};
