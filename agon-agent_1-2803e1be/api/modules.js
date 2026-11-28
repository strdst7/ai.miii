import { requireDbClient } from './db-client.js';
import { readPublicData } from './arcada-source.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'GET') return readPublicData(req, res, 'modules', 'learning_modules', 'sort_order', true);
  const supabase = await requireDbClient(req, res);
  if (!supabase) return;

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('learning_modules')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data || []);
    }
    if (req.method === 'POST') {
      const {
        code,
        title,
        phase,
        duration_label,
        status,
        summary,
        deliverable,
        what_worked,
        what_didnt,
        tools_used,
        sort_order,
      } = req.body;
      if (!code || !title) {
        return res.status(400).json({ error: 'Module code and title are required' });
      }
      const { data, error } = await supabase
        .from('learning_modules')
        .insert({
          code,
          title,
          phase: phase || 'AI Engineering',
          duration_label: duration_label || 'Self-paced Sprint',
          status: status || 'Active Orbit',
          summary: summary || '',
          deliverable: deliverable || '',
          what_worked: what_worked || '',
          what_didnt: what_didnt || '',
          tools_used: tools_used || '',
          sort_order: sort_order ?? 10,
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'PUT') {
      const { id, ...updates } = req.body;
      if (!id) return res.status(400).json({ error: 'Module ID required' });
      const { data, error } = await supabase
        .from('learning_modules')
        .update(updates)
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Module ID required' });
      const { error } = await supabase.from('learning_modules').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /modules error:', err);
    return res.status(500).json({ error: err.message });
  }
}
