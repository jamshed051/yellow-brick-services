import jwt from 'jsonwebtoken';
import type { NextRequest } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRY = '24h';

export interface AdminUser {
  id: string;
  email: string;
}

/**
 * Generate a JWT token for an admin user
 */
export function generateToken(user: AdminUser): string {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is not set');
  }

  return jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    JWT_SECRET,
    {
      expiresIn: TOKEN_EXPIRY,
      algorithm: 'HS256',
    }
  );
}

/**
 * Verify a JWT token and return the decoded payload
 */
export function verifyToken(token: string): AdminUser | null {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is not set');
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],
    }) as AdminUser;
    return decoded;
  } catch (error) {
    return null;
  }
}

/**
 * Extract user from Authorization header
 * Expected format: "Bearer <token>"
 */
export function extractUserFromRequest(req: NextRequest): AdminUser | null {
  const authHeader = req.headers.get('authorization');
  if (!authHeader) {
    return null;
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return null;
  }

  return verifyToken(token);
}

/**
 * Validate admin credentials against environment
 * Returns user object if valid, null otherwise
 */
export async function validateAdminCredentials(
  email: string,
  password: string
): Promise<AdminUser | null> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !adminPasswordHash) {
    console.error('Admin credentials not configured in environment');
    return null;
  }

  // Email must match exactly
  if (email !== adminEmail) {
    return null;
  }

  // For now, simple hash comparison
  // In production, use bcrypt or similar
  const crypto = await import('crypto');
  const passwordHash = crypto
    .createHash('sha256')
    .update(password)
    .digest('hex');

  if (passwordHash !== adminPasswordHash) {
    return null;
  }

  // Generate admin ID from email
  const adminId = crypto
    .createHash('sha256')
    .update(email)
    .digest('hex')
    .substring(0, 36);

  return {
    id: adminId,
    email: adminEmail,
  };
}

/**
 * Create auth context for shared session usage
 * This allows extracting user from cookies or headers
 */
export async function getSessionFromCookie(cookie: string): Promise<AdminUser | null> {
  try {
    // Parse cookie string for auth token
    const cookies = cookie.split(';').reduce(
      (acc, c) => {
        const [key, value] = c.trim().split('=');
        acc[key] = value;
        return acc;
      },
      {} as Record<string, string>
    );

    const token = cookies['auth-token'];
    if (!token) {
      return null;
    }

    return verifyToken(token);
  } catch (error) {
    return null;
  }
}
