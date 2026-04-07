import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function getSession() {
  if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase credentials are not configured. getSession will return null.');
    return null;
  }

  const cookieStore = await cookies();
  
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        cookie: cookieStore
          .getAll()
          .map(({ name, value }) => `${name}=${value}`)
          .join(';'),
      },
    },
  });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  return session;
}

export async function getCurrentUser() {
  const session = await getSession();
  
  if (!session) {
    return null;
  }

  return session.user;
}

export async function isAuthenticated() {
  const user = await getCurrentUser();
  return !!user;
}
