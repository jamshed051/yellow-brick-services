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
