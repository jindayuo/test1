import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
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

      return res.status(200).json(formattedPet);
    } catch (error) {
      console.error('Error fetching pet:', error);
      return res.status(500).json({ error: 'Failed to fetch pet' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
