import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET' && !supabase) {
    return res.status(503).json({ error: 'Database is not configured; changes cannot be saved right now.' });
  }

  try {
    if (req.method === 'GET') {
      if (!supabase) return res.status(200).json([]);
      try {
        const { data, error } = await supabase
          .from('inquiries')
          .select('*')
          .order('id', { ascending: false });
        if (error) {
          console.error('API /inquiries: database unavailable, returning empty list:', error.message);
          return res.status(200).json([]);
        }
        return res.status(200).json(data || []);
      } catch (err) {
        console.error('API /inquiries: database request failed, returning empty list:', err.message);
        return res.status(200).json([]);
      }
    }
    if (req.method === 'POST') {
      const { name, email, topic, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: 'Name, email, and message are required' });
      }
      const { data, error } = await supabase
        .from('inquiries')
        .insert({
          name,
          email,
          topic: topic || 'Collaborate on a Build',
          message,
          created_at: new Date().toISOString(),
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /inquiries error:', err);
    return res.status(500).json({ error: err.message });
  }
}
