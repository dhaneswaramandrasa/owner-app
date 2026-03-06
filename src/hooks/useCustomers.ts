import { useQuery } from '@tanstack/react-query';
import { customersApi } from '@/api/customers';

export const useCustomerInsights = () =>
  useQuery({
    queryKey: ['customers', 'insights'],
    queryFn: customersApi.getInsights,
    staleTime: 5 * 60 * 1000,
  });
