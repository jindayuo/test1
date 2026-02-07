import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    try {
      const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          return res.status(404).json({ error: 'User not found' });
        }
        throw error;
      }

      return res.status(200).json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      return res.status(500).json({ error: 'Failed to fetch user' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { email, full_name, phone, address } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const { data: user, error } = await supabase
        .from('users')
        .insert([{ email, full_name, phone, address }])
        .select()
        .single();

      if (error) throw error;

      return res.status(201).json(user);
    } catch (error) {
      console.error('Error creating user:', error);
      return res.status(500).json({ error: 'Failed to create user' });
    }
  }

  if (req.method === 'PUT') {
    try {
      const { full_name, phone, address } = req.body;

      const { data: user, error } = await supabase
        .from('users')
        .update({ full_name, phone, address })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      return res.status(200).json(user);
    } catch (error) {
      console.error('Error updating user:', error);
      return res.status(500).json({ error: 'Failed to update user' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
