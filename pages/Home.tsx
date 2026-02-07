import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pet } from '../types';
import { api } from '../services/api';
import { usePetContext } from '../context/PetContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState<'All' | 'Dog' | 'Cat'>('All');
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const { favorites, toggleFavorite } = usePetContext();

  useEffect(() => {
    loadPets();
  }, [category]);

  const loadPets = async () => {
    setLoading(true);
    try {
      const data = await api.pets.getAll({ category });
      setPets(data);
    } catch (error) {
      console.error('Error loading pets:', error);
      setPets([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleCategory = (newCategory: 'Dog' | 'Cat') => {
    setCategory(prev => prev === newCategory ? 'All' : newCategory);
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#111811] dark:text-white min-h-screen pb-24">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-10 pb-2">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">pets</span>
            <h1 className="text-xl font-bold tracking-tight">Pet Discovery</h1>
          </div>
          <div className="flex gap-2">
            <button className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="size-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
              <span className="material-symbols-outlined">tune</span>
            </button>
          </div>
        </div>
      </header>

      <div className="px-4 py-4">
        <label className="relative flex items-center w-full">
          <span className="material-symbols-outlined absolute left-4 text-[#638863]">search</span>
          <input className="w-full h-12 pl-12 pr-4 bg-white dark:bg-[#1e2e1e] border-none rounded-xl focus:ring-2 focus:ring-primary text-base placeholder:text-[#638863]/60 shadow-sm outline-none" placeholder="Search for your new best friend..." type="text"/>
        </label>
      </div>

      <div className="px-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-3 pb-2">
          <button 
            onClick={() => toggleCategory('Dog')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${category === 'Dog' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white dark:bg-[#1e2e1e] border border-primary/10 text-neutral-600 dark:text-neutral-300'}`}
          >
            <span className={`material-symbols-outlined text-lg ${category === 'Dog' ? '' : 'text-primary'}`}>pets</span>
            <span className="text-sm font-semibold">Dogs</span>
          </button>
          <button 
            onClick={() => toggleCategory('Cat')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${category === 'Cat' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white dark:bg-[#1e2e1e] border border-primary/10 text-neutral-600 dark:text-neutral-300'}`}
          >
            <span className={`material-symbols-outlined text-lg ${category === 'Cat' ? '' : 'text-primary'}`}>pets</span>
            <span className="text-sm font-medium">Cats</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 mt-6 mb-3">
        <h2 className="text-xl font-bold">Nearby Pets</h2>
        <button className="text-sm font-bold text-primary" onClick={() => setCategory('All')}>View All</button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 px-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-gray-200 dark:bg-gray-800 rounded-xl h-64 animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 px-4">
          {pets.length === 0 ? (
            <div className="col-span-2 text-center py-10 text-gray-500">No pets found in this category.</div>
          ) : pets.map((pet) => {
            const isFav = favorites.includes(pet.id);
            return (
              <div 
                key={pet.id} 
                onClick={() => navigate(`/pet/${pet.id}`)}
                className="group relative flex flex-col bg-white dark:bg-[#1e2e1e] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url('${pet.image}')` }}></div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(pet.id); }}
                    className={`absolute top-3 right-3 size-8 rounded-full flex items-center justify-center shadow-sm border border-white/30 transition-all ${isFav ? 'bg-white text-red-500' : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'}`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${isFav ? 'fill-1' : ''}`}>favorite</span>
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
            );
          })}
        </div>
      )}

      <div className="px-4 mt-8">
        <div className="bg-primary/10 rounded-xl p-5 border border-primary/20 flex items-center gap-4">
          <div className="size-16 shrink-0 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
            <span className="material-symbols-outlined text-4xl">volunteer_activism</span>
          </div>
          <div>
            <h4 className="font-bold text-lg leading-tight">Become a Foster</h4>
            <p className="text-sm opacity-80 mt-1">Help a pet find their forever home by fostering for a few weeks.</p>
            <button className="mt-3 text-sm font-bold text-primary flex items-center gap-1">
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
