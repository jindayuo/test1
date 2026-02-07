import express from 'express';
import { supabase } from '../server.js';

const router = express.Router();

router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data: applications, error } = await supabase
      .from('adoption_applications')
      .select(`
        *,
        pet:pets(*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

router.get('/:userId/:petId', async (req, res) => {
  try {
    const { userId, petId } = req.params;

    const { data: application, error } = await supabase
      .from('adoption_applications')
      .select('*')
      .eq('user_id', userId)
      .eq('pet_id', petId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.json(null);
      }
      throw error;
    }

    res.json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ error: 'Failed to fetch application' });
  }
});

router.post('/', async (req, res) => {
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

    res.status(201).json(application);
  } catch (error) {
    console.error('Error creating application:', error);
    res.status(500).json({ error: 'Failed to create application' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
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

    res.json(application);
  } catch (error) {
    console.error('Error updating application:', error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

export default router;
