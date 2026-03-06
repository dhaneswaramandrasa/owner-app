export interface Merchant {
  id: string;
  name: string;
  phone: string;
  outletCount: number;
}

export type OutletStatus = 'good' | 'warning' | 'closed';
export type InsightType = 'safety' | 'connection' | 'opportunity';
export type DeltaDirection = 'up' | 'down';
