const API_BASE_URL = import.meta.env.VITE_API_URL || (typeof window !== 'undefined' ? '' : 'http://localhost:3001');

export const api = {
  async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(error.error || 'Request failed');
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  },

  pets: {
    getAll: (params?: { category?: string; search?: string }) => {
      const queryParams = new URLSearchParams();
      if (params?.category && params.category !== 'All') {
        queryParams.append('category', params.category);
      }
      if (params?.search) {
        queryParams.append('search', params.search);
      }
      const queryString = queryParams.toString();
      return api.request(`/api/pets${queryString ? `?${queryString}` : ''}`);
    },

    getById: (id: string) => api.request(`/api/pets/${id}`),
  },

  users: {
    getById: (id: string) => api.request(`/api/users/${id}`),
    create: (data: { email: string; full_name?: string; phone?: string; address?: string }) =>
      api.request('/api/users', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: { full_name?: string; phone?: string; address?: string }) =>
      api.request(`/api/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
  },

  favorites: {
    getByUserId: (userId: string) => api.request(`/api/favorites/${userId}`),
    toggle: (userId: string, petId: string) =>
      api.request('/api/favorites', {
        method: 'POST',
        body: JSON.stringify({ user_id: userId, pet_id: petId }),
      }),
    remove: (userId: string, petId: string) =>
      api.request('/api/favorites', {
        method: 'DELETE',
        body: JSON.stringify({ user_id: userId, pet_id: petId }),
      }),
  },

  messages: {
    getByUserId: (userId: string) => api.request(`/api/messages/${userId}`),
    markAsRead: (id: string) =>
      api.request(`/api/messages/${id}/read`, {
        method: 'PUT',
      }),
    create: (data: {
      user_id: string;
      sender: string;
      avatar?: string;
      preview: string;
      type?: string;
      is_official?: boolean;
    }) =>
      api.request('/api/messages', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },

  applications: {
    getByUserId: (userId: string) => api.request(`/api/applications/${userId}`),
    getByUserAndPet: (userId: string, petId: string) =>
      api.request(`/api/applications/${userId}/${petId}`),
    create: (data: {
      user_id: string;
      pet_id: string;
      full_name: string;
      phone: string;
      address: string;
      housing_type?: string;
      daily_hours_min?: number;
      daily_hours_max?: number;
      motivation?: string;
      has_other_pets?: boolean;
    }) =>
      api.request('/api/applications', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, status: string) =>
      api.request(`/api/applications/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status }),
      }),
  },
};
