-- Enable Row Level Security for the tables
alter table vendor_applications enable row level security;
alter table quote_requests enable row level security;

-- Allow public form submissions for insert only
create policy "Allow public insert on vendor_applications"
  on vendor_applications
  for insert
  to anon
  with check (true);

create policy "Allow public insert on quote_requests"
  on quote_requests
  for insert
  to anon
  with check (true);

-- Allow authenticated admins to read and update both tables
create policy "Admin full access vendor_applications"
  on vendor_applications
  for all
  to authenticated
  using (true);

create policy "Admin full access quote_requests"
  on quote_requests
  for all
  to authenticated
  using (true);
