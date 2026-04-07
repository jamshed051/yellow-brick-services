import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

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

    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: 'Admin client not configured' },
        { status: 500 }
      );
    }

    // Fetch vendor statistics
    const vendorsQuery = await supabaseAdmin
      .from('vendor_applications')
      .select('status', { count: 'exact' });

    // Fetch quote statistics
    const quotesQuery = await supabaseAdmin
      .from('quote_requests')
      .select('status', { count: 'exact' });

    if (vendorsQuery.error || quotesQuery.error) {
      console.error('Database error:', vendorsQuery.error || quotesQuery.error);
      return NextResponse.json(
        { error: 'Failed to fetch statistics' },
        { status: 500 }
      );
    }

    // Count vendors by status
    const vendorsByStatus = await supabaseAdmin
      .from('vendor_applications')
      .select('status')
      .then(({ data }) => {
        const counts = {
          pending: 0,
          approved: 0,
          rejected: 0,
          under_review: 0
        };
        data?.forEach((item: any) => {
          if (item.status in counts) {
            counts[item.status as keyof typeof counts]++;
          }
        });
        return counts;
      });

    // Count quotes by status
    const quotesByStatus = await supabaseAdmin
      .from('quote_requests')
      .select('status')
      .then(({ data }) => {
        const counts = {
          pending: 0,
          in_progress: 0,
          completed: 0,
          quoted: 0
        };
        data?.forEach((item: any) => {
          if (item.status in counts) {
            counts[item.status as keyof typeof counts]++;
          }
        });
        return counts;
      });

    const stats = {
      vendors: {
        total: vendorsQuery.count || 0,
        pending: vendorsByStatus.pending,
        approved: vendorsByStatus.approved,
        rejected: vendorsByStatus.rejected,
        under_review: vendorsByStatus.under_review
      },
      quotes: {
        total: quotesQuery.count || 0,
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
