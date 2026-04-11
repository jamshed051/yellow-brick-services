export interface QuoteRequest {
  id: string;
  created_at: string;
  company_name: string;
  contact_name: string;
  phone: string;
  email: string;
  service_type: string;
  work_order_location?: string;
  message?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'quoted';
  assigned_to?: string;
  responded_at?: string;
  internal_notes?: string;
  ip_region?: string;
}
