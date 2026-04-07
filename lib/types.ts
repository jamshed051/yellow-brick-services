export interface VendorApplication {
  id: string;
  created_at: string;
  full_name: string;
  business_name: string;
  phone: string;
  email: string;
  service_counties: string[];
  has_liability_insurance: boolean;
  insurance_amount?: number;
  has_workers_comp: boolean;
  fl_license_number?: string;
  ppw_registered: boolean;
  years_experience: number;
  services_offered: string[];
  has_transportation: boolean;
  weekly_capacity: number;
  team_size: number;
  prior_nationals: string[];
  background_check_consent: boolean;
  additional_notes?: string;
  agreed_to_terms: boolean;
  status: 'pending' | 'approved' | 'rejected' | 'under_review';
  reviewed_by?: string;
  reviewed_at?: string;
  internal_notes?: string;
  ip_region?: string;
  source_url?: string;
}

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

export interface DashboardStats {
  total_vendors: number;
  pending_vendors: number;
  approved_vendors: number;
  total_quotes: number;
  pending_quotes: number;
}
