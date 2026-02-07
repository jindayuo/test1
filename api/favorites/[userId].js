import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { userId } = req.query;

  if (req.method === 'GET') {
    try {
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

      return res.status(200).json(formattedFavorites);
    } catch (error) {
      console.error('Error fetching favorites:', error);
      return res.status(500).json({ error: 'Failed to fetch favorites' });
    }
  }

  if (req.method === 'POST') {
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

        return res.status(200).json({ favorited: false });
      }

      const { data: favorite, error } = await supabase
        .from('favorites')
        .insert([{ user_id, pet_id }])
        .select()
        .single();

      if (error) throw error;

      return res.status(201).json({ favorited: true, favorite });
    } catch (error) {
      console.error('Error toggling favorite:', error);
      return res.status(500).json({ error: 'Failed to toggle favorite' });
    }
  }

  if (req.method === 'DELETE') {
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

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Error removing favorite:', error);
      return res.status(500).json({ error: 'Failed to remove favorite' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
