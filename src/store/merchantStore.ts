import { create } from 'zustand';
import { Merchant } from '@/types/domain.types';

interface MerchantState {
  merchant: Merchant | null;
  setMerchant: (merchant: Merchant) => void;
  clearMerchant: () => void;
}

export const useMerchantStore = create<MerchantState>((set) => ({
  merchant: {
    id: 'merchant-001',
    name: 'Toko Kemang',
    phone: '+6281234567890',
    outletCount: 3,
  },
  setMerchant: (merchant) => set({ merchant }),
  clearMerchant: () => set({ merchant: null }),
}));
