import supabase from './db-client.js';
import { learningResources as fallbackResources } from './_fallback-data.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET' && !supabase) {
    return res.status(503).json({ error: 'Database is not configured; changes cannot be saved right now.' });
  }

  try {
    if (req.method === 'GET') {
      if (supabase) {
        try {
          const { data, error } = await supabase
            .from('learning_resources')
            .select('*')
            .order('id', { ascending: true });
          if (
            !error &&
            Array.isArray(data) &&
            data.length > 0 &&
            data.every((row) => row && 'why_chosen' in row && 'rating_verdict' in row && 'module_code' in row)
          ) {
            return res.status(200).json(data);
          }
          if (error) console.error('API /resources: database unavailable, using bundled data:', error.message);
        } catch (err) {
          console.error('API /resources: database request failed, using bundled data:', err.message);
        }
      }
      return res.status(200).json(fallbackResources);
    }
    if (req.method === 'POST') {
      const {
        title,
        provider,
        category,
        cost,
        module_code,
        url,
        why_chosen,
        rating_verdict,
      } = req.body;
      if (!title || !provider) {
        return res.status(400).json({ error: 'Title and provider are required' });
      }
      const { data, error } = await supabase
        .from('learning_resources')
        .insert({
          title,
          provider,
          category: category || 'Free Course',
          cost: cost || 'Free',
          module_code: module_code || 'F01',
          url: url || 'https://www.credly.com/users/nur-amirah-mohd-kamil/badges',
          why_chosen: why_chosen || '',
          rating_verdict: rating_verdict || 'High Signal — Ship With It',
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Resource ID required' });
      const { error } = await supabase.from('learning_resources').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /resources error:', err);
    return res.status(500).json({ error: err.message });
  }
}
