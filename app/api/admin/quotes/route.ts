import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { initializePool, query, getOne, execute } from '@/lib/mysql';
import { buildUpdateQuery, formatDateTime, FilterCondition } from '@/lib/db-utils';
import type { RowDataPacket } from 'mysql2/promise';

interface QuoteRow extends RowDataPacket {
  [key: string]: any;
}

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

    // Get query parameters
    const url = new URL(request.url);
    const status = url.searchParams.get('status');
    const search = url.searchParams.get('search');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const offset = parseInt(url.searchParams.get('offset') || '0');

    // Build WHERE clause with search
    let whereSql = '';
    let whereValues: any[] = [];

    if (status || search) {
      const parts: string[] = [];
      const values: any[] = [];

      // Add status filter
      if (status) {
        parts.push('status = ?');
        values.push(status);
      }

      // Add search filter
      if (search) {
        parts.push(`(company_name LIKE ? OR contact_name LIKE ?)`);
        values.push(`%${search}%`, `%${search}%`);
      }

      whereSql = ` WHERE ${parts.join(' AND ')}`;
      whereValues = values;
    }

    // Build count query
    const countSql = `SELECT COUNT(*) as count FROM quote_requests${whereSql}`;
    const countResult = await query<{ count: number }[]>(countSql, whereValues);
    const total = countResult[0]?.count || 0;

    // Build data query with pagination
    const dataSql = `SELECT * FROM quote_requests${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    const dataValues = [...whereValues, limit, offset];
    const data = await query<QuoteRow[]>(dataSql, dataValues);

    return NextResponse.json({
      data,
      total,
      limit,
      offset
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quotes' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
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

    const body = await request.json();
    const { id, status, internal_notes } = body;

    if (!id) {
      return NextResponse.json(
        { error: 'ID is required' },
        { status: 400 }
      );
    }

    const updateData = {
      status,
      internal_notes,
      assigned_to: session.id,
      responded_at: formatDateTime()
    };

    const whereConditions: FilterCondition[] = [
      { field: 'id', operator: '=', value: id }
    ];

    const { sql, values } = buildUpdateQuery(
      'quote_requests',
      updateData,
      whereConditions
    );

    try {
      await execute(sql, values);
    } catch (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json(
        { error: 'Failed to update quote' },
        { status: 500 }
      );
    }

    // Fetch updated record
    const selectSql = 'SELECT * FROM quote_requests WHERE id = ?';
    const updatedRecord = await getOne<QuoteRow>(selectSql, [id]);

    return NextResponse.json({
      success: true,
      data: updatedRecord
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to update quote' },
      { status: 500 }
    );
  }
}
