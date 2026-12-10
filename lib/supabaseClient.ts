import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey && /^https?:\/\//.test(supabaseUrl)
);

const effectiveUrl = isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co';
const effectiveKey = isSupabaseConfigured ? supabaseAnonKey : 'placeholder-anon-key';

const client: SupabaseClient = createClient(effectiveUrl, effectiveKey, {
  auth: {
    persistSession: isSupabaseConfigured,
    autoRefreshToken: isSupabaseConfigured,
  },
});

if (!isSupabaseConfigured) {
  console.warn('[AI Studio] Supabase env vars not configured — auth/database features running in fallback mode');
  const notConfiguredErr = {
    name: 'AuthApiError',
    message: 'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.',
    status: 503,
  };
  Object.assign(client.auth, {
    getSession: async () => ({ data: { session: null }, error: null }),
    getUser: async () => ({ data: { user: null }, error: notConfiguredErr }),
    signOut: async () => ({ error: null }),
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: notConfiguredErr }),
    signUp: async () => ({ data: { user: null, session: null }, error: notConfiguredErr }),
    onAuthStateChange: () => ({
      data: { subscription: { id: 'noop', callback: () => {}, unsubscribe: () => {} } },
    }),
  });
}

// Cliente principal (browser) — incluye auth automáticamente
export const supabase = client;

// Cliente para rutas de API del servidor — usa el JWT del usuario
export function createServerClient(accessToken: string) {
  return createClient(effectiveUrl, effectiveKey, {
    global: {
      headers: { Authorization: `Bearer ${accessToken}` },
    },
    auth: { persistSession: false },
  });
}
