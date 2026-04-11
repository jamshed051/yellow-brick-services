import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { initializePool, query, getOne, execute, count } from '@/lib/mysql';
import {
  buildSelectQuery,
  buildCountQuery,
  buildUpdateQuery,
  formatDateTime,
  FilterCondition,
  parseJsonField
} from '@/lib/db-utils';
import type { RowDataPacket } from 'mysql2/promise';

interface VendorRow extends RowDataPacket {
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

    // Build filters
    const filters: FilterCondition[] = [];

    if (status) {
      filters.push({ field: 'status', operator: '=', value: status });
    }

    // Build WHERE clause with search
    let whereSql = '';
    let whereValues: any[] = [];

    if (filters.length > 0 || search) {
      const parts: string[] = [];
      const values: any[] = [];

      // Add status filter
      if (status) {
        parts.push('status = ?');
        values.push(status);
      }

      // Add search filter
      if (search) {
        parts.push(`(full_name LIKE ? OR email LIKE ?)`);
        values.push(`%${search}%`, `%${search}%`);
      }

      whereSql = ` WHERE ${parts.join(' AND ')}`;
      whereValues = values;
    }

    // Build count query
    const countSql = `SELECT COUNT(*) as count FROM vendor_applications${whereSql}`;
    const countResult = await query<{ count: number }[]>(countSql, whereValues);
    const total = countResult[0]?.count || 0;

    // Build data query with pagination
    const dataSql = `SELECT * FROM vendor_applications${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    const dataValues = [...whereValues, limit, offset];
    const data = await query<VendorRow[]>(dataSql, dataValues);

    // Parse JSON fields
    const parsedData = data.map(row => ({
      ...row,
      service_counties: parseJsonField(row.service_counties),
      services_offered: parseJsonField(row.services_offered),
      prior_nationals: parseJsonField(row.prior_nationals),
    }));

    return NextResponse.json({
      data: parsedData,
      total,
      limit,
      offset
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vendors' },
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
      reviewed_by: session.id,
      reviewed_at: formatDateTime()
    };

    const whereConditions: FilterCondition[] = [
      { field: 'id', operator: '=', value: id }
    ];

    const { sql, values } = buildUpdateQuery(
      'vendor_applications',
      updateData,
      whereConditions
    );

    try {
      await execute(sql, values);
    } catch (dbError) {
      console.error('Database error:', dbError);
      return NextResponse.json(
        { error: 'Failed to update vendor' },
        { status: 500 }
      );
    }

    // Fetch updated record
    const selectSql = 'SELECT * FROM vendor_applications WHERE id = ?';
    const updatedRecord = await getOne<VendorRow>(selectSql, [id]);

    if (updatedRecord) {
      updatedRecord.service_counties = parseJsonField(updatedRecord.service_counties);
      updatedRecord.services_offered = parseJsonField(updatedRecord.services_offered);
      updatedRecord.prior_nationals = parseJsonField(updatedRecord.prior_nationals);
    }

    return NextResponse.json({
      success: true,
      data: updatedRecord
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to update vendor' },
      { status: 500 }
    );
  }
}
