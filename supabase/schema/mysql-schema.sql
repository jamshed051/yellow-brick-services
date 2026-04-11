-- MySQL Schema for Yellow Brick Services
-- Converted from PostgreSQL/Supabase schema

-- Create admin_users table (replaces Supabase Auth)
CREATE TABLE IF NOT EXISTS admin_users (
  id CHAR(36) PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE INDEX idx_admin_email ON admin_users(email);

-- Create vendor_applications table
CREATE TABLE IF NOT EXISTS vendor_applications (
  id CHAR(36) PRIMARY KEY,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  full_name VARCHAR(255) NOT NULL,
  business_name VARCHAR(255),
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  service_counties JSON NOT NULL COMMENT 'Array of service counties',
  has_liability_insurance BOOLEAN NOT NULL,
  insurance_amount VARCHAR(100),
  has_workers_comp VARCHAR(50) NOT NULL,
  fl_license_number VARCHAR(50),
  ppw_registered VARCHAR(50) NOT NULL,
  years_experience VARCHAR(50) NOT NULL,
  services_offered JSON NOT NULL COMMENT 'Array of services',
  has_transportation BOOLEAN NOT NULL,
  weekly_capacity VARCHAR(100) NOT NULL,
  team_size VARCHAR(50) NOT NULL,
  prior_nationals JSON COMMENT 'Array of prior nationals',
  background_check_consent VARCHAR(50) NOT NULL,
  additional_notes TEXT,
  agreed_to_terms BOOLEAN NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' COMMENT 'pending, approved, rejected, under_review',
  reviewed_by CHAR(36),
  reviewed_at TIMESTAMP NULL,
  internal_notes TEXT,
  ip_region VARCHAR(100),
  source_url VARCHAR(512),
  FOREIGN KEY (reviewed_by) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at),
  INDEX idx_email (email),
  INDEX idx_full_name (full_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create quote_requests table
CREATE TABLE IF NOT EXISTS quote_requests (
  id CHAR(36) PRIMARY KEY,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  company_name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  work_order_location VARCHAR(255) NOT NULL,
  message TEXT,
  status VARCHAR(50) DEFAULT 'new' COMMENT 'new, pending, in_progress, completed, quoted',
  assigned_to CHAR(36),
  responded_at TIMESTAMP NULL,
  internal_notes TEXT,
  ip_region VARCHAR(100),
  FOREIGN KEY (assigned_to) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at),
  INDEX idx_email (email),
  INDEX idx_company_name (company_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
