import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { initializePool, query } from '@/lib/mysql';

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Initialize MySQL pool
    await initializePool();

    // Fetch vendor counts by status
    const vendorCountsResult = await query<{ status: string; count: number }[]>(
      'SELECT status, COUNT(*) as count FROM vendor_applications GROUP BY status'
    );

    // Fetch quote counts by status
    const quoteCountsResult = await query<{ status: string; count: number }[]>(
      'SELECT status, COUNT(*) as count FROM quote_requests GROUP BY status'
    );

    // Aggregate vendor counts
    const vendorsByStatus = {
      pending: 0,
      approved: 0,
      rejected: 0,
      under_review: 0
    };

    vendorCountsResult.forEach((item: any) => {
      if (item.status in vendorsByStatus) {
        vendorsByStatus[item.status as keyof typeof vendorsByStatus] = item.count;
      }
    });

    // Aggregate quote counts
    const quotesByStatus = {
      new: 0,
      pending: 0,
      in_progress: 0,
      completed: 0,
      quoted: 0
    };

    quoteCountsResult.forEach((item: any) => {
      if (item.status in quotesByStatus) {
        quotesByStatus[item.status as keyof typeof quotesByStatus] = item.count;
      }
    });

    const totalVendors = Object.values(vendorsByStatus).reduce((a, b) => a + b, 0);
    const totalQuotes = Object.values(quotesByStatus).reduce((a, b) => a + b, 0);

    const stats = {
      vendors: {
        total: totalVendors,
        pending: vendorsByStatus.pending,
        approved: vendorsByStatus.approved,
        rejected: vendorsByStatus.rejected,
        under_review: vendorsByStatus.under_review
      },
      quotes: {
        total: totalQuotes,
        new: quotesByStatus.new,
        pending: quotesByStatus.pending,
        in_progress: quotesByStatus.in_progress,
        completed: quotesByStatus.completed,
        quoted: quotesByStatus.quoted
      }
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
