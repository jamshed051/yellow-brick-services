import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { initializePool, execute, getOne } from '@/lib/mysql';
import { buildUpdateQuery, formatDateTime, FilterCondition } from '@/lib/db-utils';

export async function PATCH(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Initialize MySQL pool
    await initializePool();

    const body = await request.json();
    const { id, target, status, internal_notes } = body as {
      id?: string;
      target?: 'vendor' | 'quote';
      status?: string;
      internal_notes?: string;
    };

    if (!id || !target || !status) {
      return NextResponse.json(
        { error: 'id, target, and status are required' },
        { status: 400 }
      );
    }

    const table = target === 'vendor' ? 'vendor_applications' : 'quote_requests';
    const updatePayload: Record<string, any> = {
      status,
    };

    if (internal_notes !== undefined) {
      updatePayload.internal_notes = internal_notes;
    }

    if (target === 'vendor') {
      updatePayload.reviewed_by = session.id;
      updatePayload.reviewed_at = formatDateTime();
    } else {
      updatePayload.assigned_to = session.id;
      updatePayload.responded_at = formatDateTime();
    }

    const whereConditions: FilterCondition[] = [
      {
        field: 'id',
        operator: '=',
        value: id,
      },
    ];

    const { sql, values } = buildUpdateQuery(table, updatePayload, whereConditions);

    try {
      await execute(sql, values);
    } catch (dbError) {
      console.error('Status update error:', dbError);
      return NextResponse.json(
        { error: 'Failed to update status' },
        { status: 500 }
      );
    }

    // Fetch updated record
    const selectSql = `SELECT * FROM ${table} WHERE id = ?`;
    const updatedRecord = await getOne(selectSql, [id]);

    return NextResponse.json({ success: true, data: updatedRecord });
  } catch (error) {
    console.error('Update status API error:', error);
    return NextResponse.json(
      { error: 'Failed to update status' },
      { status: 500 }
    );
  }
}
