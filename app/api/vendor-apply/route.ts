import { NextRequest, NextResponse } from 'next/server';
import { initializePool, execute } from '@/lib/mysql';
import { generateUUID, buildInsertQuery, stringifyJsonField } from '@/lib/db-utils';
import { vendorApplicationSchema } from '@/lib/validations';
import { sendVendorNotification, sendVendorConfirmation } from '@/lib/email';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = vendorApplicationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Initialize MySQL pool
  await initializePool();

  const ip_region = req.headers.get('x-vercel-ip-city') ?? 'unknown';
  const source_url = req.headers.get('referer') ?? '';

  // Generate UUID for the vendor application
  const vendorId = generateUUID();

  // Prepare data with string conversions for JSON fields
  const insertData = {
    id: vendorId,
    ...parsed.data,
    service_counties: stringifyJsonField(parsed.data.service_counties),
    services_offered: stringifyJsonField(parsed.data.services_offered),
    prior_nationals: stringifyJsonField(parsed.data.prior_nationals),
    ip_region,
    source_url,
  };

  try {
    const { sql, values } = buildInsertQuery('vendor_applications', insertData);
    await execute(sql, values);
  } catch (dbError) {
    console.error('Database insert error:', dbError);
    return NextResponse.json({ success: false }, { status: 500 });
  }

  try {
    await Promise.all([
      sendVendorNotification(parsed.data),
      sendVendorConfirmation(parsed.data.email, parsed.data.full_name)
    ]);
  } catch (emailError) {
    console.error('Email sending error:', emailError);
    // Don't fail the request if emails fail
  }

  return NextResponse.json({ success: true, id: vendorId });
}
