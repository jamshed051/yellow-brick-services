import mysql from 'mysql2/promise';
import { RowDataPacket, FieldPacket } from 'mysql2/promise';

let pool: mysql.Pool | null = null;

export interface QueryResult<T = any> {
  rows: T[];
  affectedRows?: number;
  insertId?: number;
}

/**
 * Initialize MySQL connection pool
 */
export async function initializePool() {
  if (pool) return pool;

  const connectionUrl = process.env.DATABASE_URL;
  if (!connectionUrl) {
    throw new Error('DATABASE_URL environment variable is not set');
  }

  try {
    pool = await mysql.createPool(connectionUrl);
    console.log('MySQL connection pool initialized');
    return pool;
  } catch (error) {
    console.error('Failed to initialize MySQL pool:', error);
    throw error;
  }
}

/**
 * Get MySQL pool instance
 */
export function getPool(): mysql.Pool {
  if (!pool) {
    throw new Error('MySQL pool not initialized. Call initializePool() first.');
  }
  return pool;
}

/**
 * Execute a SELECT query and return all rows
 */
export async function query<T extends RowDataPacket[] = RowDataPacket[]>(
  sql: string,
  values?: any[]
): Promise<T> {
  const poolInstance = getPool();
  const connection = await poolInstance.getConnection();
  try {
    const [rows] = await connection.query<T>(sql, values);
    return rows;
  } finally {
    connection.release();
  }
}

/**
 * Execute a query and return a single row
 */
export async function getOne<T extends RowDataPacket = RowDataPacket>(
  sql: string,
  values?: any[]
): Promise<T | null> {
  const rows = await query<T[]>(sql, values);
  return rows.length > 0 ? rows[0] : null;
}

/**
 * Execute a query and return multiple rows
 */
export async function getMany<T extends RowDataPacket = RowDataPacket>(
  sql: string,
  values?: any[]
): Promise<T[]> {
  return query<T[]>(sql, values);
}

/**
 * Execute an INSERT, UPDATE, or DELETE query
 */
export async function execute(
  sql: string,
  values?: any[]
): Promise<{ affectedRows: number; insertId: number }> {
  const poolInstance = getPool();
  const connection = await poolInstance.getConnection();
  try {
    const [result] = await connection.execute(sql, values);
    const info = result as any;
    return {
      affectedRows: info.affectedRows || 0,
      insertId: info.insertId || 0,
    };
  } finally {
    connection.release();
  }
}

/**
 * Count rows matching a query
 */
export async function count(sql: string, values?: any[]): Promise<number> {
  const result = await getOne<{ count: number }>(sql, values);
  return result?.count || 0;
}

/**
 * Close the connection pool
 */
export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    console.log('MySQL connection pool closed');
  }
}

/**
 * Execute a transaction
 */
export async function transaction<T>(
  callback: (connection: mysql.PoolConnection) => Promise<T>
): Promise<T> {
  const poolInstance = getPool();
  const connection = await poolInstance.getConnection();
  
  try {
    await connection.beginTransaction();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
