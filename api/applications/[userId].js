import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { userId } = req.query;

  if (req.method === 'GET') {
    try {
      const { data: applications, error } = await supabase
        .from('adoption_applications')
        .select(`
          *,
          pet:pets(*)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return res.status(200).json(applications);
    } catch (error) {
      console.error('Error fetching applications:', error);
      return res.status(500).json({ error: 'Failed to fetch applications' });
    }
  }

  if (req.method === 'POST') {
    try {
      const {
        user_id,
        pet_id,
        full_name,
        phone,
        address,
        housing_type,
        daily_hours_min,
        daily_hours_max,
        motivation,
        has_other_pets
      } = req.body;

      if (!user_id || !pet_id || !full_name || !phone || !address) {
        return res.status(400).json({
          error: 'user_id, pet_id, full_name, phone, and address are required'
        });
      }

      const { data: application, error } = await supabase
        .from('adoption_applications')
        .insert([{
          user_id,
          pet_id,
          full_name,
          phone,
          address,
          housing_type: housing_type || 'House',
          daily_hours_min: daily_hours_min || 6,
          daily_hours_max: daily_hours_max || 8,
          motivation,
          has_other_pets: has_other_pets || false,
          status: 'pending'
        }])
        .select(`
          *,
          pet:pets(*)
        `)
        .single();

      if (error) throw error;

      return res.status(201).json(application);
    } catch (error) {
      console.error('Error creating application:', error);
      return res.status(500).json({ error: 'Failed to create application' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
