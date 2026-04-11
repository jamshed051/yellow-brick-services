create table quote_requests (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  company_name text not null,
  contact_name text not null,
  phone text not null,
  email text not null,
  service_type text not null,
  work_order_location text not null,
  message text,
  status text default 'new',
  assigned_to text,
  responded_at timestamptz,
  internal_notes text,
  ip_region text
);
