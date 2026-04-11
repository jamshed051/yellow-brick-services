import { cookies } from 'next/headers';
import { getSessionFromCookie, verifyToken, AdminUser } from './jwt-auth';

/**
 * Get current session from cookies
 * Returns user object if authenticated, null otherwise
 */
export async function getSession(): Promise<AdminUser | null> {
  try {
    const cookieStore = await cookies();
    const cookieString = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join(';');

    return await getSessionFromCookie(cookieString);
  } catch (error) {
    console.error('Failed to get session:', error);
    return null;
  }
}

/**
 * Get current authenticated user
 */
export async function getCurrentUser(): Promise<AdminUser | null> {
  return getSession();
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return !!user;
}
