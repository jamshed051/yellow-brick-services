export * from './vendor';
export * from './quote';

export interface DashboardStats {
  total_vendors: number;
  pending_vendors: number;
  approved_vendors: number;
  total_quotes: number;
  pending_quotes: number;
}
