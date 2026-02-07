import express from 'express';
import { supabase } from '../server.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = supabase
      .from('pets')
      .select(`
        *,
        shelter:shelters(*),
        traits:pet_traits(trait)
      `)
      .order('created_at', { ascending: false });

    if (category && category !== 'All') {
      query = query.eq('category', category);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,breed.ilike.%${search}%`);
    }

    const { data: pets, error } = await query;

    if (error) throw error;

    const formattedPets = pets.map(pet => ({
      ...pet,
      traits: pet.traits.map(t => t.trait)
    }));

    res.json(formattedPets);
  } catch (error) {
    console.error('Error fetching pets:', error);
    res.status(500).json({ error: 'Failed to fetch pets' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: pet, error } = await supabase
      .from('pets')
      .select(`
        *,
        shelter:shelters(*),
        traits:pet_traits(trait)
      `)
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Pet not found' });
      }
      throw error;
    }

    const formattedPet = {
      ...pet,
      traits: pet.traits.map(t => t.trait)
    };

    res.json(formattedPet);
  } catch (error) {
    console.error('Error fetching pet:', error);
    res.status(500).json({ error: 'Failed to fetch pet' });
  }
});

export default router;
