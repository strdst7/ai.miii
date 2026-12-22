import { createClient } from '@supabase/supabase-js';
import { triggerRestore } from './db-wake.js';

// Prefer the server-side Supabase URL; NEXT_PUBLIC_SUPABASE_URL is a legacy
// fallback for deployments where only that variable was provisioned.
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  '';

// Export null when Supabase is not configured so handlers can fall back to the
// bundled dataset instead of crashing at import time.
const supabase =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY, {
        global: {
          fetch: async (url, options) => {
            const res = await fetch(url, options);
            if (!res.ok && res.status >= 500) triggerRestore();
            return res;
          },
        },
      })
    : null;

export default supabase;
