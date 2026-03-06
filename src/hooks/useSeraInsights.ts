import { useQuery } from '@tanstack/react-query';
import { seraApi } from '@/api/sera';

export const useSeraInsights = () =>
  useQuery({
    queryKey: ['sera', 'insights', 'today'],
    queryFn: seraApi.getInsightsToday,
    staleTime: 60 * 60 * 1000,
  });
