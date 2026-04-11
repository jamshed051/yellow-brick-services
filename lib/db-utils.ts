import { v4 as uuidv4 } from 'uuid';
import { RowDataPacket } from 'mysql2/promise';

/**
 * Generate a UUID v4 string
 */
export function generateUUID(): string {
  return uuidv4();
}

/**
 * Filter condition for WHERE clause
 */
export interface FilterCondition {
  field: string;
  operator: '=' | '!=' | '>' | '<' | '>=' | '<=' | 'LIKE' | 'IN';
  value: any;
}

/**
 * Build WHERE clause from filter conditions
 * Returns { sql, values } for parameterized queries
 */
export function buildWhereClause(
  conditions: FilterCondition[]
): { sql: string; values: any[] } {
  if (conditions.length === 0) {
    return { sql: '', values: [] };
  }

  const sql = conditions
    .map((c) => {
      if (c.operator === 'IN') {
        const placeholders = (c.value as any[]).map(() => '?').join(',');
        return `${c.field} IN (${placeholders})`;
      }
      if (c.operator === 'LIKE') {
        return `${c.field} LIKE ?`;
      }
      return `${c.field} ${c.operator} ?`;
    })
    .join(' AND ');

  const values = conditions.flatMap((c) => {
    if (c.operator === 'IN') {
      return c.value;
    }
    if (c.operator === 'LIKE') {
      return `%${c.value}%`;
    }
    return c.value;
  });

  return { sql: `WHERE ${sql}`, values };
}

/**
 * Build ORDER BY clause
 */
export function buildOrderClause(
  sortBy: string = 'created_at',
  sortOrder: 'ASC' | 'DESC' = 'DESC'
): string {
  // Sanitize field name (prevent SQL injection)
  const sanitizedField = sortBy.replace(/[^a-zA-Z0-9_]/g, '');
  if (!sanitizedField) return 'ORDER BY created_at DESC';
  return `ORDER BY ${sanitizedField} ${sortOrder}`;
}

/**
 * Build LIMIT and OFFSET clause for pagination
 */
export function buildPaginationClause(
  limit: number = 50,
  offset: number = 0
): string {
  const sanitizedLimit = Math.max(1, Math.min(limit, 10000)); // Cap at 10k
  const sanitizedOffset = Math.max(0, offset);
  return `LIMIT ${sanitizedLimit} OFFSET ${sanitizedOffset}`;
}

/**
 * Build a complete SELECT query with filtering, ordering, and pagination
 */
export function buildSelectQuery(options: {
  table: string;
  filters?: FilterCondition[];
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
  limit?: number;
  offset?: number;
  fields?: string[];
}): { sql: string; values: any[] } {
  const {
    table,
    filters = [],
    sortBy = 'created_at',
    sortOrder = 'DESC',
    limit = 50,
    offset = 0,
    fields = ['*'],
  } = options;

  const fieldsStr = fields.join(', ');
  let sql = `SELECT ${fieldsStr} FROM ${table}`;

  const whereClause = buildWhereClause(filters);
  if (whereClause.sql) {
    sql += ` ${whereClause.sql}`;
  }

  sql += ` ${buildOrderClause(sortBy, sortOrder)}`;
  sql += ` ${buildPaginationClause(limit, offset)}`;

  return { sql, values: whereClause.values };
}

/**
 * Build a COUNT query
 */
export function buildCountQuery(options: {
  table: string;
  filters?: FilterCondition[];
}): { sql: string; values: any[] } {
  const { table, filters = [] } = options;

  let sql = `SELECT COUNT(*) AS count FROM ${table}`;

  const whereClause = buildWhereClause(filters);
  if (whereClause.sql) {
    sql += ` ${whereClause.sql}`;
  }

  return { sql, values: whereClause.values };
}

/**
 * Build INSERT query
 */
export function buildInsertQuery(
  table: string,
  data: Record<string, any>
): { sql: string; values: any[] } {
  const fields = Object.keys(data);
  const placeholders = fields.map(() => '?').join(', ');
  const fieldsList = fields.join(', ');
  const values = fields.map((f) => data[f]);

  const sql = `INSERT INTO ${table} (${fieldsList}) VALUES (${placeholders})`;
  return { sql, values };
}

/**
 * Build UPDATE query
 */
export function buildUpdateQuery(
  table: string,
  data: Record<string, any>,
  whereConditions: FilterCondition[]
): { sql: string; values: any[] } {
  const updateFields = Object.keys(data);
  const updateSet = updateFields.map((f) => `${f} = ?`).join(', ');
  const updateValues = updateFields.map((f) => data[f]);

  const whereClause = buildWhereClause(whereConditions);
  const sql =
    `UPDATE ${table} SET ${updateSet} ` +
    (whereClause.sql ? whereClause.sql : '');

  return { sql, values: [...updateValues, ...whereClause.values] };
}

/**
 * Build a COUNT by GROUP query (for aggregations)
 */
export function buildGroupCountQuery(options: {
  table: string;
  groupBy: string;
  filters?: FilterCondition[];
}): { sql: string; values: any[] } {
  const { table, groupBy, filters = [] } = options;

  let sql = `SELECT ${groupBy}, COUNT(*) AS count FROM ${table}`;

  const whereClause = buildWhereClause(filters);
  if (whereClause.sql) {
    sql += ` ${whereClause.sql}`;
  }

  sql += ` GROUP BY ${groupBy}`;

  return { sql, values: whereClause.values };
}

/**
 * Convert camelCase to snake_case
 */
export function toSnakeCase(str: string): string {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

/**
 * Convert snake_case to camelCase
 */
export function toCamelCase(str: string): string {
  return str.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
}

/**
 * Convert row data from snake_case to camelCase
 */
export function rowToCamelCase<T extends RowDataPacket>(row: T): T {
  const result: any = {};
  for (const [key, value] of Object.entries(row)) {
    const camelKey = toCamelCase(key);
    result[camelKey] = value;
  }
  return result as T;
}

/**
 * Convert multiple rows from snake_case to camelCase
 */
export function rowsToCamelCase<T extends RowDataPacket>(rows: T[]): T[] {
  return rows.map(rowToCamelCase);
}

/**
 * Escape SQL string values
 */
export function escapeSqlString(value: string): string {
  return value.replace(/'/g, "''");
}

/**
 * Format date to MySQL DATETIME format
 */
export function formatDateTime(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

/**
 * Parse JSON field from MySQL (handles string/object)
 */
export function parseJsonField(value: any): any {
  if (!value) return null;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }
  return value;
}

/**
 * Stringify for JSON field in MySQL
 */
export function stringifyJsonField(value: any): string {
  if (!value) return 'null';
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
}
