import {
  TodaySalesData,
  WalletData,
  CustomerInsightsData,
  StoreHealthData,
  SeraInsightsData,
} from '@/types/api.types';

export const mockTodaySales: TodaySalesData = {
  totalSales: 10_500_000,
  deltaPercent: 15,
  deltaDirection: 'up',
  transactions: 85,
  avgOrder: 123_500,
  topItem: {
    name: 'Es Kopi Susu',
    sold: 150,
  },
  operatingMode: {
    name: 'Weekend – High Volume',
  },
};

export const mockWallet: WalletData = {
  balance: 5_000_000,
  inTransit: 1_000_000,
  pending: 2_500_000,
  subscription: {
    name: 'POS Pro — Toko Kemang',
    dueDate: '2024-11-20',
    amount: 300_000,
  },
};

export const mockCustomerInsights: CustomerInsightsData = {
  repeatRatePercent: 60,
  repeatRatePrevious: 55,
  feedback: [
    {
      id: '1',
      rating: 5,
      text: 'Pelayanannya ramah sekali.',
      customerName: 'Siti',
    },
    {
      id: '2',
      rating: 4,
      text: 'Kopinya enak, tempatnya nyaman.',
      customerName: 'Budi',
    },
    {
      id: '3',
      rating: 2,
      text: 'Pesanan sedikit terlambat.',
      customerName: 'Ahmad',
    },
  ],
  vipVisit: {
    customerName: 'Doni S.',
    store: 'Toko Kemang',
    memberSince: '2022',
    visitCount: 150,
  },
};

export const mockStoreHealth: StoreHealthData = {
  outlets: [
    {
      id: '1',
      name: 'Toko Kemang',
      isOpen: true,
      isOnline: true,
      managerOnDuty: 'Rina',
      status: 'good',
      statusMessage: 'Semua sistem berjalan normal',
    },
    {
      id: '2',
      name: 'Toko Senayan',
      isOpen: true,
      isOnline: false,
      managerOnDuty: 'Ahmad',
      status: 'warning',
      statusMessage: 'POS Offline (15 menit)',
      statusDetail: 'Data penjualan mungkin tertunda.',
    },
    {
      id: '3',
      name: 'Toko PIK',
      isOpen: false,
      isOnline: false,
      managerOnDuty: 'Budi',
      status: 'closed',
      opensAt: '08:00',
    },
  ],
};

export const mockSeraInsights: SeraInsightsData = {
  insights: [
    {
      id: '1',
      type: 'safety',
      title: 'Settlement Selesai',
      body: 'Dana dari transaksi kemarin sudah masuk ke dompet Trustera kamu. Total Rp 8.200.000 sudah aman.',
    },
    {
      id: '2',
      type: 'connection',
      title: 'Pelanggan Setia Aktif',
      body: 'Doni S. sudah 3 kali kunjungan minggu ini. Pertimbangkan memberikan apresiasi khusus untuk pelanggan VIP-mu.',
    },
    {
      id: '3',
      type: 'opportunity',
      title: 'Peluang Penjualan Sore',
      body: 'Penjualan kamu biasanya naik 30% antara jam 15:00–18:00. Pastikan stok Es Kopi Susu cukup untuk sore ini.',
    },
  ],
};
