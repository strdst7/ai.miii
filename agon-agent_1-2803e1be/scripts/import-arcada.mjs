import { createClient } from '@supabase/supabase-js';

// Run only after applying supabase/migrations/20261128_create_portfolio_tables.sql
// to the same project. Requires a service-role key in the local environment;
// never expose that key to the browser or an HTTP handler.
if (process.argv[2] !== '--execute') {
  console.error('Import is opt-in: node scripts/import-arcada.mjs --execute');
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error('Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your local environment.');
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false } });
const tables = [
  ['modules', 'learning_modules'],
  ['certificates', 'certificates'],
  ['projects', 'projects'],
  ['resources', 'learning_resources'],
  ['reflections', 'field_notes'],
];

for (const [endpoint, table] of tables) {
  const response = await fetch(`https://miii-ai-t51u.arcada.app/api/${endpoint}`);
  if (!response.ok) throw new Error(`Arcada ${endpoint}: HTTP ${response.status}`);
  const rows = await response.json();
  if (!Array.isArray(rows) || !rows.length || rows.some(row => !Number.isInteger(row.id))) {
    throw new Error(`Arcada ${endpoint}: missing or invalid rows; refusing to overwrite database`);
  }
  const { error } = await db.from(table).upsert(rows, { onConflict: 'id' });
  if (error) throw new Error(`Supabase ${table}: ${error.message}`);
  console.log(`${table}: imported ${rows.length} rows`);
}

// Inquiries may contain private contact information: intentionally not copied.
