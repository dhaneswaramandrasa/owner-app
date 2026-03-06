import { useQuery } from '@tanstack/react-query';
import { walletApi } from '@/api/wallet';

export const useWallet = () =>
  useQuery({
    queryKey: ['wallet'],
    queryFn: walletApi.getWallet,
    staleTime: 5 * 60 * 1000,
  });
