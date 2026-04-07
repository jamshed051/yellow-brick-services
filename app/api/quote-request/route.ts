import { NextRequest, NextResponse } from 'next/server';
import { supabaseClient } from '@/lib/supabase';
import { quoteRequestSchema } from '@/lib/validation';
import { sendQuoteConfirmationEmail, sendQuoteNotificationToAdmin } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request data
    const validationResult = quoteRequestSchema.safeParse(body);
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
      .from('quote_requests')
      .insert([
        {
          company_name: data.company_name,
          contact_name: data.contact_name,
          phone: data.phone,
          email: data.email,
          service_type: data.service_type,
          work_order_location: data.work_order_location,
          message: data.message,
          ip_region: ip
        }
      ])
      .select('id')
      .single();

    if (insertError) {
      console.error('Database insert error:', insertError);
      return NextResponse.json(
        { error: 'Failed to save quote request' },
        { status: 500 }
      );
    }

    const requestId = insertedData.id;

    // Send confirmation emails
    try {
      await Promise.all([
        sendQuoteConfirmationEmail({
          contact_name: data.contact_name,
          email: data.email,
          company_name: data.company_name,
          service_type: data.service_type,
          request_id: requestId
        }),
        sendQuoteNotificationToAdmin({
          contact_name: data.contact_name,
          email: data.email,
          company_name: data.company_name,
          service_type: data.service_type,
          request_id: requestId
        })
      ]);
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      // Don't fail the request if emails fail - the request is still saved
    }

    return NextResponse.json(
      {
        success: true,
        requestId,
        message: 'Quote request received. We will prepare a quote and contact you shortly.'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Quote request error:', error);
    return NextResponse.json(
      { error: 'Failed to submit quote request' },
      { status: 500 }
    );
  }
}
