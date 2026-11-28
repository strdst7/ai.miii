const SOURCE = 'https://miii-ai-t51u.arcada.app';

// Legacy public-data fallback for deployments without Supabase configured.
// Never forward unauthenticated mutations.
export async function servePublicData(req, res, endpoint) {
  if (req.method !== 'GET') {
    res.status(503).json({ error: 'Writing requires a configured, authenticated database.' });
    return;
  }

  try {
    const response = await fetch(`${SOURCE}/api/${endpoint}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Source returned ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Source returned invalid data');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json(data);
  } catch (error) {
    console.error(`Arcada /api/${endpoint} sync error:`, error);
    res.status(502).json({ error: 'The data source is temporarily unavailable.' });
  }
}

export async function readPublicData(req, res, endpoint, table, orderColumn, ascending) {
  const { createDbClient } = await import('./db-client.js');
  const client = createDbClient();
  if (!client) return servePublicData(req, res, endpoint);
  try {
    const { data, error } = await client.from(table).select('*').order(orderColumn, { ascending });
    if (error) throw error;
    return res.status(200).json(data || []);
  } catch (error) {
    console.error(`Supabase ${table} read failed:`, error);
    return res.status(503).json({ error: 'The database is temporarily unavailable.' });
  }
}
