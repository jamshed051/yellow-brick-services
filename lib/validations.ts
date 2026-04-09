import { z } from 'zod';

export const vendorApplicationSchema = z.object({
  full_name: z.string().min(2, 'Full name is required'),
  business_name: z.string().min(2, 'Business name is required'),
  phone: z.string().regex(/^\d{10}$/, 'Valid 10-digit phone number required'),
  email: z.string().email('Valid email required'),
  service_counties: z.array(z.string()).min(1, 'Select at least one county'),
  has_liability_insurance: z.boolean(),
  insurance_amount: z.number().int().positive().optional(),
  has_workers_comp: z.boolean(),
  fl_license_number: z.string().optional(),
  ppw_registered: z.boolean(),
  years_experience: z.number().int().min(0),
  services_offered: z.array(z.string()).min(1, 'Select at least one service'),
  has_transportation: z.boolean(),
  weekly_capacity: z.number().int().min(1),
  team_size: z.number().int().min(1),
  prior_nationals: z.array(z.string()).default([]),
  background_check_consent: z.boolean(),
  additional_notes: z.string().optional(),
  agreed_to_terms: z.boolean().refine(v => v === true, {
    message: 'You must agree to the terms and conditions'
  })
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
