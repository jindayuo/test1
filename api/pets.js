import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  if (req.method === 'GET') {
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

      return res.status(200).json(formattedPets);
    } catch (error) {
      console.error('Error fetching pets:', error);
      return res.status(500).json({ error: 'Failed to fetch pets' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
