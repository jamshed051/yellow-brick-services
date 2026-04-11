# Supabase Schema and Security

## Auth configuration
- Use Supabase Auth with email/password provider only.
- Disable public sign-ups in the Supabase dashboard to restrict registration to invited users.
- Admin users should be managed via Supabase Auth users, not a separate table.

## Tables
- `vendor_applications`
- `quote_requests`

## Row Level Security
Both tables require Row Level Security (RLS).

### Policy rules
- Public `anon` users may only `INSERT` into `vendor_applications` and `quote_requests`.
- Authenticated users may `SELECT`, `UPDATE`, and other operations.

## Applied policies
- `Allow public insert on vendor_applications`
- `Allow public insert on quote_requests`
- `Admin full access vendor_applications`
- `Admin full access quote_requests`

## Notes
- The `admin_users` table is not needed when using Supabase Auth directly.
- If you want to limit admin access further, tighten the authenticated policy to specific roles or claims.
