import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    try {
      const { data: message, error } = await supabase
        .from('messages')
        .update({ unread: false })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      return res.status(200).json(message);
    } catch (error) {
      console.error('Error marking message as read:', error);
      return res.status(500).json({ error: 'Failed to mark message as read' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
