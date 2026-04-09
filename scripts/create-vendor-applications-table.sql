-- Create vendor_applications table
CREATE TABLE IF NOT EXISTS vendor_applications (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamptz DEFAULT now(),
  full_name text NOT NULL,
  business_name text,
  phone text NOT NULL,
  email text NOT NULL,
  service_counties text[] NOT NULL,
  has_liability_insurance boolean NOT NULL,
  insurance_amount text,
  has_workers_comp text NOT NULL,
  fl_license_number text,
  ppw_registered text NOT NULL,
  years_experience text NOT NULL,
  services_offered text[] NOT NULL,
  has_transportation boolean NOT NULL,
  weekly_capacity text NOT NULL,
  team_size text NOT NULL,
  prior_nationals text[],
  background_check_consent text NOT NULL,
  additional_notes text,
  agreed_to_terms boolean NOT NULL,
  status text DEFAULT 'pending',
  reviewed_by text,
  reviewed_at timestamptz,
  internal_notes text,
  ip_region text,
  source_url text
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_vendor_applications_email ON vendor_applications(email);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_vendor_applications_status ON vendor_applications(status);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_vendor_applications_created_at ON vendor_applications(created_at DESC);
