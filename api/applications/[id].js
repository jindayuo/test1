import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    try {
      const { status } = req.body;

      if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
        return res.status(400).json({ error: 'Valid status is required' });
      }

      const { data: application, error } = await supabase
        .from('adoption_applications')
        .update({ status })
        .eq('id', id)
        .select(`
          *,
          pet:pets(*)
        `)
        .single();

      if (error) throw error;

      return res.status(200).json(application);
    } catch (error) {
      console.error('Error updating application:', error);
      return res.status(500).json({ error: 'Failed to update application' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
