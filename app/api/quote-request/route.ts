import { NextRequest, NextResponse } from 'next/server';
import { initializePool, execute } from '@/lib/mysql';
import { generateUUID, buildInsertQuery } from '@/lib/db-utils';
import { quoteRequestSchema } from '@/lib/validations';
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

    // Initialize MySQL pool
    await initializePool();

    // Generate UUID for the request
    const requestId = generateUUID();

    // Build and execute INSERT query
    const insertData = {
      id: requestId,
      company_name: data.company_name,
      contact_name: data.contact_name,
      phone: data.phone,
      email: data.email,
      service_type: data.service_type,
      work_order_location: data.work_order_location,
      message: data.message || null,
      ip_region: ip
    };

    const { sql, values } = buildInsertQuery('quote_requests', insertData);
    
    try {
      await execute(sql, values);
    } catch (dbError) {
      console.error('Database insert error:', dbError);
      return NextResponse.json(
        { error: 'Failed to save quote request' },
        { status: 500 }
      );
    }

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
