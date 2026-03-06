export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface TodaySalesData {
  totalSales: number;
  deltaPercent: number;
  deltaDirection: 'up' | 'down';
  transactions: number;
  avgOrder: number;
  topItem: {
    name: string;
    sold: number;
  };
  operatingMode: {
    name: string;
  };
}

export interface WalletData {
  balance: number;
  inTransit: number;
  pending: number;
  subscription: {
    name: string;
    dueDate: string;
    amount: number;
  };
}

export interface CustomerInsightsData {
  repeatRatePercent: number;
  repeatRatePrevious: number;
  feedback: FeedbackItem[];
  vipVisit?: VIPVisit;
}

export interface FeedbackItem {
  id: string;
  rating: number;
  text: string;
  customerName: string;
}

export interface VIPVisit {
  customerName: string;
  store: string;
  memberSince: string;
  visitCount: number;
}

export interface StoreHealthData {
  outlets: OutletData[];
}

export interface OutletData {
  id: string;
  name: string;
  isOpen: boolean;
  isOnline: boolean;
  managerOnDuty: string;
  status: 'good' | 'warning' | 'closed';
  statusMessage?: string;
  statusDetail?: string;
  opensAt?: string;
}

export interface SeraInsightsData {
  insights: InsightItem[];
}

export interface InsightItem {
  id: string;
  type: 'safety' | 'connection' | 'opportunity';
  title: string;
  body: string;
}
