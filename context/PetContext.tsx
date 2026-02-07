import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../services/api';

interface PetContextType {
  favorites: string[];
  userId: string;
  setUserId: (id: string) => void;
  toggleFavorite: (id: string) => Promise<void>;
  loading: boolean;
}

const PetContext = createContext<PetContextType | undefined>(undefined);

export const PetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [userId, setUserId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('pet_user_id');
      return saved || '550e8400-e29b-41d4-a716-446655440201';
    } catch (e) {
      return '550e8400-e29b-41d4-a716-446655440201';
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('pet_user_id', userId);
    loadFavorites();
  }, [userId]);

  const loadFavorites = async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      const favoritePets = await api.favorites.getByUserId(userId);
      setFavorites(favoritePets.map((pet: any) => pet.id));
    } catch (error) {
      console.error('Error loading favorites:', error);
      try {
        const saved = localStorage.getItem('pet_favorites');
        setFavorites(saved ? JSON.parse(saved) : []);
      } catch (e) {
        setFavorites([]);
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async (id: string) => {
    if (!userId) return;

    const isFav = favorites.includes(id);
    
    try {
      if (isFav) {
        await api.favorites.remove(userId, id);
      } else {
        await api.favorites.toggle(userId, id);
      }
      
      setFavorites(prev => 
        prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
      );
    } catch (error) {
      console.error('Error toggling favorite:', error);
      setFavorites(prev => 
        prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
      );
    }
  };

  return (
    <PetContext.Provider value={{ favorites, userId, setUserId, toggleFavorite, loading }}>
      {children}
    </PetContext.Provider>
  );
};

export const usePetContext = () => {
  const context = useContext(PetContext);
  if (!context) throw new Error('usePetContext must be used within a PetProvider');
  return context;
};
