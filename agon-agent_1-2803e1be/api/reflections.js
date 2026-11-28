import { requireDbClient } from './db-client.js';
import { readPublicData } from './arcada-source.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'GET') return readPublicData(req, res, 'reflections', 'field_notes', 'id', false);
  const supabase = await requireDbClient(req, res);
  if (!supabase) return;

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('field_notes')
        .select('*')
        .order('id', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const {
        title,
        published_date,
        platform,
        category,
        what_worked,
        what_failed,
        key_lesson,
        external_url,
        read_time,
      } = req.body;
      if (!title || !key_lesson) {
        return res.status(400).json({ error: 'Title and key lesson are required' });
      }
      const { data, error } = await supabase
        .from('field_notes')
        .insert({
          title,
          published_date: published_date || 'November 2026',
          platform: platform || 'miii.ai Field Log',
          category: category || 'What Broke & Why',
          what_worked: what_worked || '',
          what_failed: what_failed || '',
          key_lesson,
          external_url: external_url || 'https://dev.to/miii',
          read_time: read_time || '5 min read',
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Note ID required' });
      const { error } = await supabase.from('field_notes').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /reflections error:', err);
    return res.status(500).json({ error: err.message });
  }
}
