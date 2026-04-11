import { z } from 'zod';

export const vendorApplicationSchema = z.object({
  full_name: z.string().min(2),
  business_name: z.string().optional(),
  phone: z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/),
  email: z.string().email(),
  service_counties: z.array(z.string()).min(1),
  has_liability_insurance: z.boolean(),
  insurance_amount: z.string().optional(),
  has_workers_comp: z.enum(['yes', 'no', 'exempt']),
  fl_license_number: z.string().optional(),
  ppw_registered: z.enum(['yes', 'no', 'never_heard']),
  years_experience: z.enum(['less_than_1', '1_3', '3_5', '5_plus']),
  services_offered: z.array(z.string()).min(1),
  has_transportation: z.boolean(),
  weekly_capacity: z.enum(['1_5', '5_15', '15_30', '30_plus']),
  team_size: z.enum(['solo', 'small_crew', 'larger_team']),
  prior_nationals: z.array(z.string()).optional(),
  background_check_consent: z.enum(['yes', 'no', 'on_file']),
  additional_notes: z.string().optional(),
  agreed_to_terms: z.literal(true)
});

export const quoteRequestSchema = z.object({
  company_name: z.string().min(2, 'Company name is required'),
  contact_name: z.string().min(2, 'Contact name is required'),
  phone: z.string().regex(/^\d{10}$/, 'Valid 10-digit phone number required'),
  email: z.string().email('Valid email required'),
  service_type: z.string().min(1, 'Service type is required'),
  work_order_location: z.string().optional(),
  message: z.string().optional()
});

export type VendorApplicationFormData = z.infer<typeof vendorApplicationSchema>;
export type QuoteRequestFormData = z.infer<typeof quoteRequestSchema>;
