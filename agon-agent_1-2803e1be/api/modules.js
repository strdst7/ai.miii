import supabase from './db-client.js';
import { learningModules as fallbackModules } from './_fallback-data.js';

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
            .from('learning_modules')
            .select('*')
            .order('sort_order', { ascending: true });
          if (
            !error &&
            Array.isArray(data) &&
            data.length > 0 &&
            data.every((row) => row && typeof row.code === 'string' && 'deliverable' in row && 'tools_used' in row)
          ) {
            return res.status(200).json(data);
          }
          if (error) console.error('API /modules: database unavailable, using bundled data:', error.message);
        } catch (err) {
          console.error('API /modules: database request failed, using bundled data:', err.message);
        }
      }
      return res.status(200).json(fallbackModules);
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
