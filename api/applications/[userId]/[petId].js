import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { userId, petId } = req.query;

  if (req.method === 'GET') {
    try {
      const { data: application, error } = await supabase
        .from('adoption_applications')
        .select('*')
        .eq('user_id', userId)
        .eq('pet_id', petId)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          return res.status(200).json(null);
        }
        throw error;
      }

      return res.status(200).json(application);
    } catch (error) {
      console.error('Error fetching application:', error);
      return res.status(500).json({ error: 'Failed to fetch application' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
