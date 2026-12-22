import supabase from './db-client.js';
import { projects as fallbackProjects } from './_fallback-data.js';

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
            .from('projects')
            .select('*')
            .order('id', { ascending: true });
          if (
            !error &&
            Array.isArray(data) &&
            data.length > 0 &&
            data.every((row) => row && 'summary' in row && 'module_code' in row && 'lessons_learned' in row)
          ) {
            return res.status(200).json(data);
          }
          if (error) console.error('API /projects: database unavailable, using bundled data:', error.message);
        } catch (err) {
          console.error('API /projects: database request failed, using bundled data:', err.message);
        }
      }
      return res.status(200).json(fallbackProjects);
    }
    if (req.method === 'POST') {
      const {
        code,
        title,
        domain,
        module_code,
        summary,
        architecture_notes,
        lessons_learned,
        tech_stack,
        live_url,
        repo_url,
        status,
        featured,
      } = req.body;
      if (!title || !summary) {
        return res.status(400).json({ error: 'Title and summary are required' });
      }
      const { data, error } = await supabase
        .from('projects')
        .insert({
          code: code || 'EXP',
          title,
          domain: domain || 'AI ENGINEERING',
          module_code: module_code || 'F04',
          summary,
          architecture_notes: architecture_notes || '',
          lessons_learned: lessons_learned || '',
          tech_stack: tech_stack || 'Python, Docker',
          live_url: live_url || '',
          repo_url: repo_url || 'https://github.com/strdst7',
          status: status || 'Open Source Repo',
          featured: Boolean(featured),
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'PUT') {
      const { id, ...updates } = req.body;
      if (!id) return res.status(400).json({ error: 'Project ID required' });
      const { data, error } = await supabase
        .from('projects')
        .update(updates)
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Project ID required' });
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /projects error:', err);
    return res.status(500).json({ error: err.message });
  }
}
