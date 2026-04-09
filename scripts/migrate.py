#!/usr/bin/env python3
import os
import sys

try:
    import psycopg2
except ImportError:
    print("Installing psycopg2...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "psycopg2-binary"])
    import psycopg2

# SQL content
SQL_CONTENT = """
CREATE TABLE IF NOT EXISTS vendor_applications (
    id BIGSERIAL PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    full_name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    service_counties TEXT[] NOT NULL DEFAULT '{}',
    has_liability_insurance BOOLEAN NOT NULL DEFAULT FALSE,
    insurance_amount NUMERIC,
    has_workers_comp BOOLEAN NOT NULL DEFAULT FALSE,
    fl_license_number TEXT,
    ppw_registered BOOLEAN NOT NULL DEFAULT FALSE,
    years_experience TEXT,
    services_offered TEXT[] NOT NULL DEFAULT '{}',
    has_transportation BOOLEAN NOT NULL DEFAULT FALSE,
    weekly_capacity TEXT,
    team_size TEXT,
    prior_nationals BOOLEAN NOT NULL DEFAULT FALSE,
    background_check_consent BOOLEAN NOT NULL DEFAULT FALSE,
    additional_notes TEXT,
    agreed_to_terms BOOLEAN NOT NULL DEFAULT FALSE,
    status TEXT DEFAULT 'pending',
    reviewed_by TEXT,
    reviewed_at TIMESTAMP WITH TIME ZONE,
    internal_notes TEXT,
    ip_region TEXT,
    source_url TEXT
);

CREATE INDEX IF NOT EXISTS vendor_applications_email_idx ON vendor_applications(email);
CREATE INDEX IF NOT EXISTS vendor_applications_status_idx ON vendor_applications(status);
CREATE INDEX IF NOT EXISTS vendor_applications_created_at_idx ON vendor_applications(created_at);
"""

def run_migration():
    supabase_url = os.getenv('SUPABASE_URL')
    supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY')
    
    if not supabase_url or not supabase_key:
        print("Error: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables are required")
        return False
    
    try:
        # Parse Supabase URL to get connection details
        # URL format: https://project-ref.supabase.co
        from urllib.parse import urlparse
        parsed_url = urlparse(supabase_url)
        project_ref = parsed_url.hostname.split('.')[0]
        
        # Supabase connection string
        conn_string = f"postgresql://postgres:{supabase_key}@db.{project_ref}.supabase.co:5432/postgres"
        
        print(f"Connecting to Supabase database...")
        conn = psycopg2.connect(conn_string)
        cur = conn.cursor()
        
        print("Executing migration...")
        cur.execute(SQL_CONTENT)
        conn.commit()
        
        print("✓ Migration completed successfully!")
        print("✓ vendor_applications table created with all columns and indexes")
        
        cur.close()
        conn.close()
        return True
        
    except Exception as e:
        print(f"✗ Migration failed: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    success = run_migration()
    sys.exit(0 if success else 1)
