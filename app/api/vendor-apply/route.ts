import { NextRequest, NextResponse } from 'next/server';
import { supabaseClient } from '@/lib/supabase';
import { vendorApplicationSchema } from '@/lib/validation';
import { sendVendorConfirmationEmail, sendVendorNotificationToAdmin } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request data
    const validationResult = vendorApplicationSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: 'Validation failed',
          details: validationResult.error.flatten()
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Get client IP for regional tracking
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';

    if (!supabaseClient) {
      return NextResponse.json(
        { error: 'Database client not configured' },
        { status: 500 }
      );
    }

    // Insert into Supabase
    const { data: insertedData, error: insertError } = await supabaseClient
      .from('vendor_applications')
      .insert([
        {
          full_name: data.full_name,
          business_name: data.business_name,
          phone: data.phone,
          email: data.email,
          service_counties: data.service_counties,
          has_liability_insurance: data.has_liability_insurance,
          insurance_amount: data.insurance_amount,
          has_workers_comp: data.has_workers_comp,
          fl_license_number: data.fl_license_number,
          ppw_registered: data.ppw_registered,
          years_experience: data.years_experience,
          services_offered: data.services_offered,
          has_transportation: data.has_transportation,
          weekly_capacity: data.weekly_capacity,
          team_size: data.team_size,
          prior_nationals: data.prior_nationals,
          background_check_consent: data.background_check_consent,
          additional_notes: data.additional_notes,
          agreed_to_terms: data.agreed_to_terms,
          ip_region: ip,
          source_url: request.headers.get('referer') || undefined
        }
      ])
      .select('id')
      .single();

    if (insertError) {
      console.error('Database insert error:', insertError);
      return NextResponse.json(
        { error: 'Failed to save application' },
        { status: 500 }
      );
    }

    const applicationId = insertedData.id;

    // Send confirmation emails
    try {
      await Promise.all([
        sendVendorConfirmationEmail({
          full_name: data.full_name,
          email: data.email,
          business_name: data.business_name,
          application_id: applicationId
        }),
        sendVendorNotificationToAdmin({
          full_name: data.full_name,
          email: data.email,
          business_name: data.business_name,
          application_id: applicationId
        })
      ]);
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      // Don't fail the request if emails fail - the application is still saved
    }

    return NextResponse.json(
      {
        success: true,
        applicationId,
        message: 'Application received. We will review and contact you within 2-3 business days.'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Vendor application error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
