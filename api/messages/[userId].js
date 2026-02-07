import { supabase } from './_supabase.js';

export default async function handler(req, res) {
  const { userId } = req.query;

  if (req.method === 'GET') {
    try {
      const { data: messages, error } = await supabase
        .from('messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedMessages = messages.map(msg => ({
        id: msg.id,
        sender: msg.sender,
        avatar: msg.avatar,
        preview: msg.preview,
        type: msg.type,
        isOfficial: msg.is_official,
        unread: msg.unread,
        time: formatTime(msg.created_at)
      }));

      return res.status(200).json(formattedMessages);
    } catch (error) {
      console.error('Error fetching messages:', error);
      return res.status(500).json({ error: 'Failed to fetch messages' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { user_id, sender, avatar, preview, type, is_official } = req.body;

      if (!user_id || !sender || !preview) {
        return res.status(400).json({ error: 'user_id, sender, and preview are required' });
      }

      const { data: message, error } = await supabase
        .from('messages')
        .insert([{
          user_id,
          sender,
          avatar: avatar || null,
          preview,
          type: type || 'default',
          is_official: is_official || false,
          unread: true
        }])
        .select()
        .single();

      if (error) throw error;

      return res.status(201).json(message);
    } catch (error) {
      console.error('Error creating message:', error);
      return res.status(500).json({ error: 'Failed to create message' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

function formatTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString();
}
