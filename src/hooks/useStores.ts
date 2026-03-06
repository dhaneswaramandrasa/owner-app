import { useQuery } from '@tanstack/react-query';
import { storesApi } from '@/api/stores';

export const useStoreHealth = () =>
  useQuery({
    queryKey: ['stores', 'health'],
    queryFn: storesApi.getHealth,
    staleTime: 5 * 60 * 1000,
  });
