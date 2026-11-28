import { createClient } from '@supabase/supabase-js';
import { triggerRestore } from './db-wake.js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Always use the publishable key, never a service-role key in public API routes.
export function createDbClient(token) {
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
      fetch: async (requestUrl, options) => {
        const response = await fetch(requestUrl, options);
        if (!response.ok && response.status >= 500) triggerRestore();
        return response;
      },
    },
  });
}

export async function requireDbClient(req, res) {
  const token = /^Bearer\s+(.+)$/i.exec(req.headers.authorization || '')?.[1];
  const client = token && createDbClient(token);
  if (!client) {
    res.status(401).json({ error: 'Sign in to modify data.' });
    return null;
  }
  const { data: { user }, error } = await client.auth.getUser(token);
  if (error || !user) {
    res.status(401).json({ error: 'Invalid or expired session.' });
    return null;
  }
  // Database RLS policies must still authorize the individual operation.
  return client;
}
