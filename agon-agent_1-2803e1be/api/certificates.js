import supabase from './db-client.js';
import { certificates as fallbackCertificates } from './_fallback-data.js';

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
            .from('certificates')
            .select('*')
            .order('sort_date', { ascending: false });
          if (
            !error &&
            Array.isArray(data) &&
            data.length > 0 &&
            data.every((row) => row && 'verification_status' in row && 'is_latest' in row && 'credential_url' in row)
          ) {
            return res.status(200).json(data);
          }
          if (error) console.error('API /certificates: database unavailable, using bundled data:', error.message);
        } catch (err) {
          console.error('API /certificates: database request failed, using bundled data:', err.message);
        }
      }
      return res.status(200).json(fallbackCertificates);
    }
    if (req.method === 'POST') {
      const {
        title,
        issuer,
        issued_date,
        sort_date,
        verification_status,
        missing_from_aimirah,
        is_latest,
        credential_url,
        badge_image_url,
        category,
        notes,
      } = req.body;
      if (!title || !issuer) {
        return res.status(400).json({ error: 'Title and issuer are required' });
      }
      const { data, error } = await supabase
        .from('certificates')
        .insert({
          title,
          issuer,
          issued_date: issued_date || '2026',
          sort_date: sort_date || '2026-11-28',
          verification_status: verification_status || 'Owner Submitted',
          missing_from_aimirah: Boolean(missing_from_aimirah),
          is_latest: Boolean(is_latest),
          credential_url: credential_url || '',
          badge_image_url: badge_image_url || '',
          category: category || 'AI Engineering',
          notes: notes || '',
        })
        .select('*')
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }
    if (req.method === 'PUT') {
      const { id, ...updates } = req.body;
      if (!id) return res.status(400).json({ error: 'Certificate ID required' });
      const { data, error } = await supabase
        .from('certificates')
        .update(updates)
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Certificate ID required' });
      const { error } = await supabase.from('certificates').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /certificates error:', err);
    return res.status(500).json({ error: err.message });
  }
}
