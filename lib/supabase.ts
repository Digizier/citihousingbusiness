import { createClient, SupabaseClient } from '@supabase/supabase-js';

const DEFAULT_PROJECT_URL = 'https://hzsimjpdzegssgcntczb.supabase.co';
const DEFAULT_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6c2ltanBkemVnc3NnY250Y3piIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMDE4NjQsImV4cCI6MjExMTg3Nzg2NH0.4a2jd3iehLA5Tkj8Bvl8nBF6W31g-7OSsghdnjTYRo4';

function isValidHttpUrl(url?: string): boolean {
  if (!url) return false;
  const cleaned = url.trim().replace(/^["']|["']$/g, '');
  if (!cleaned || cleaned === 'undefined' || cleaned === 'null') return false;
  return cleaned.startsWith('http://') || cleaned.startsWith('https://');
}

function getValidUrl(envUrl?: string, fallback: string = DEFAULT_PROJECT_URL): string {
  if (isValidHttpUrl(envUrl)) {
    return envUrl!.trim().replace(/^["']|["']$/g, '');
  }
  return fallback;
}

function getValidKey(envKey?: string, fallback: string = DEFAULT_ANON_KEY): string {
  if (!envKey) return fallback;
  const cleaned = envKey.trim().replace(/^["']|["']$/g, '');
  if (!cleaned || cleaned === 'undefined' || cleaned === 'null' || cleaned.length < 20) {
    return fallback;
  }
  return cleaned;
}

const DB_ENDPOINT = getValidUrl(process.env.NEXT_PUBLIC_SUPABASE_URL, DEFAULT_PROJECT_URL);
const DB_PUBLIC_KEY = getValidKey(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, DEFAULT_ANON_KEY);

let singletonClient: SupabaseClient | null = null;
let cachedAdminToken = '';
let adminClient: SupabaseClient | null = null;

export function getCloudClient(): SupabaseClient {
  if (!singletonClient) {
    singletonClient = createClient(DB_ENDPOINT, DB_PUBLIC_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
      global: {
        headers: {
          'x-application-name': 'citihousingbusiness',
        },
      },
    });
  }
  return singletonClient;
}

/**
 * Returns a Supabase client carrying the active admin session token header
 * so Storage RLS policies can authorize admin uploads, deletes, and signed URLs.
 */
export function getAdminStorageClient(token: string): SupabaseClient {
  if (!token) return getCloudClient();
  if (!adminClient || cachedAdminToken !== token) {
    cachedAdminToken = token;
    adminClient = createClient(DB_ENDPOINT, DB_PUBLIC_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
      global: {
        headers: {
          'x-application-name': 'citihousingbusiness',
          'x-admin-token': token,
        },
      },
    });
  }
  return adminClient;
}

export const dbClient = getCloudClient();
