import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pet } from '../types';
import { api } from '../services/api';
import { usePetContext } from '../context/PetContext';

const Favorites: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = usePetContext();
  const [favoritePets, setFavoritePets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, [favorites]);

  const loadFavorites = async () => {
    if (favorites.length === 0) {
      setFavoritePets([]);
      setLoading(false);
      return;
    }
    
    setLoading(true);
    try {
      const data = await api.favorites.getByUserId('550e8400-e29b-41d4-a716-446655440201');
      setFavoritePets(data);
    } catch (error) {
      console.error('Error loading favorites:', error);
      setFavoritePets([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#111811] dark:text-white min-h-screen pb-24">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-10 pb-4 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-3">
             <button onClick={() => navigate(-1)} className="text-[#111811] dark:text-white p-2 -ml-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">arrow_back_ios_new</span>
            </button>
            <h1 className="text-xl font-bold tracking-tight">My Favorites</h1>
          </div>
          <div className="flex items-center justify-center size-8 bg-red-50 text-red-500 rounded-full text-xs font-bold">
            {favoritePets.length}
          </div>
        </div>
      </header>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 px-4 mt-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-gray-200 dark:bg-gray-800 rounded-xl h-64 animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 px-4 mt-6">
          {favoritePets.length === 0 ? (
             <div className="col-span-2 flex flex-col items-center justify-center py-20 opacity-60">
               <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-4">
                  <span className="material-symbols-outlined text-4xl text-gray-400">favorite_border</span>
               </div>
               <p className="font-semibold text-lg">No favorites yet</p>
               <p className="text-sm mt-1">Start exploring to add some pets!</p>
               <button onClick={() => navigate('/')} className="mt-6 px-6 py-2 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/20">
                  Explore Pets
               </button>
             </div>
          ) : favoritePets.map((pet) => (
             <div 
               key={pet.id} 
               onClick={() => navigate(`/pet/${pet.id}`)}
               className="group relative flex flex-col bg-white dark:bg-[#1e2e1e] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
             >
              <div className="relative aspect-[4/5] overflow-hidden">
                <div className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url('${pet.image}')` }}></div>
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(pet.id); }}
                  className="absolute top-3 right-3 size-8 bg-white text-red-500 rounded-full flex items-center justify-center shadow-sm border border-white/30"
                >
                  <span className="material-symbols-outlined text-[20px] fill-1">favorite</span>
                </button>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-base truncate">{pet.name}, {pet.age}</h3>
                  <span className={`material-symbols-outlined text-lg ${pet.gender === 'Male' ? 'text-primary' : 'text-blue-400'}`}>
                    {pet.gender === 'Male' ? 'male' : 'female'}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[#638863] text-xs">
                  <span className="material-symbols-outlined text-[14px]">location_on</span>
                  <span>{pet.distance} away</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
