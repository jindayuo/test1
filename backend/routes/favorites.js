import express from 'express';
import { supabase } from '../server.js';

const router = express.Router();

router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data: favorites, error } = await supabase
      .from('favorites')
      .select(`
        pet_id,
        pets(
          *,
          shelter:shelters(*),
          traits:pet_traits(trait)
        )
      `)
      .eq('user_id', userId);

    if (error) throw error;

    const formattedFavorites = favorites.map(fav => ({
      ...fav.pets,
      traits: fav.pets.traits.map(t => t.trait)
    }));

    res.json(formattedFavorites);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { user_id, pet_id } = req.body;

    if (!user_id || !pet_id) {
      return res.status(400).json({ error: 'user_id and pet_id are required' });
    }

    const { data: existing, error: checkError } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', user_id)
      .eq('pet_id', pet_id)
      .single();

    if (existing) {
      const { error: deleteError } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user_id)
        .eq('pet_id', pet_id);

      if (deleteError) throw deleteError;

      return res.json({ favorited: false });
    }

    const { data: favorite, error } = await supabase
      .from('favorites')
      .insert([{ user_id, pet_id }])
      .select()
      .single();

    if (error) throw error;

    res.json({ favorited: true, favorite });
  } catch (error) {
    console.error('Error toggling favorite:', error);
    res.status(500).json({ error: 'Failed to toggle favorite' });
  }
});

router.delete('/', async (req, res) => {
  try {
    const { user_id, pet_id } = req.body;

    if (!user_id || !pet_id) {
      return res.status(400).json({ error: 'user_id and pet_id are required' });
    }

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user_id)
      .eq('pet_id', pet_id);

    if (error) throw error;

    res.json({ success: true });
  } catch (error) {
    console.error('Error removing favorite:', error);
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

export default router;
