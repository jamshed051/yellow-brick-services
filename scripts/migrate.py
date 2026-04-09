#!/usr/bin/env python3
import os
import sys
from pathlib import Path

# Add parent directory to path for imports
sys.path.insert(0, str(Path(__file__).parent.parent))

try:
    from supabase import create_client
except ImportError:
    print("Installing supabase client...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "supabase"])
    from supabase import create_client

def run_migration():
    supabase_url = os.getenv('SUPABASE_URL')
    supabase_key = os.getenv('SUPABASE_SERVICE_ROLE_KEY') or os.getenv('SUPABASE_ANON_KEY')
    
    if not supabase_url or not supabase_key:
        print("Error: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables are required")
        print("Available env vars:", list(os.environ.keys()))
        return False
    
    try:
        print(f"Connecting to Supabase: {supabase_url}")
        client = create_client(supabase_url, supabase_key)
        
        # Read SQL file
        sql_path = Path(__file__).parent / 'create-vendor-applications-table.sql'
        with open(sql_path, 'r') as f:
            sql_content = f.read()
        
        print("SQL content loaded successfully")
        print(f"Executing migration from {sql_path}...")
        
        # Execute each statement separately
        statements = [s.strip() for s in sql_content.split(';') if s.strip()]
        
        for i, statement in enumerate(statements, 1):
            print(f"\n[{i}/{len(statements)}] Executing statement...")
            print(f"Statement preview: {statement[:100]}...")
            
            # Using the Supabase Python client to execute raw SQL
            result = client.postgrest.rpc("exec_sql", {"query": statement})
            print(f"✓ Statement {i} executed")
        
        print("\n✓ Migration completed successfully!")
        return True
        
    except Exception as e:
        print(f"✗ Migration failed: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    success = run_migration()
    sys.exit(0 if success else 1)
