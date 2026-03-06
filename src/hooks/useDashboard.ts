import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/api/dashboard';

export const useTodaySales = () =>
  useQuery({
    queryKey: ['dashboard', 'today'],
    queryFn: dashboardApi.getToday,
    staleTime: 5 * 60 * 1000,
  });
