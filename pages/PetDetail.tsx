import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Pet } from '../types';
import { api } from '../services/api';
import { usePetContext } from '../context/PetContext';

const PetDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = usePetContext();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  
  const isFav = pet ? favorites.includes(pet.id) : false;

  useEffect(() => {
    if (id) {
      loadPet();
    }
  }, [id]);

  const loadPet = async () => {
    if (!id) return;
    
    setLoading(true);
    try {
      const data = await api.pets.getById(id);
      setPet(data);
    } catch (error) {
      console.error('Error loading pet:', error);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto bg-white dark:bg-background-dark shadow-xl overflow-x-hidden pb-24">
        <div className="h-96 bg-gray-200 dark:bg-gray-800 animate-pulse"></div>
        <div className="p-6 space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded animate-pulse"></div>
          <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded animate-pulse w-1/2"></div>
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!pet) {
    return null;
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-[480px] mx-auto bg-white dark:bg-background-dark shadow-xl overflow-x-hidden pb-24">
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 pt-10 bg-gradient-to-b from-black/40 to-transparent pointer-events-none">
        <button 
          onClick={() => navigate('/')} 
          className="flex pointer-events-auto items-center justify-center size-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div className="flex gap-2 pointer-events-auto">
          <button className="flex items-center justify-center size-10 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-colors">
            <span className="material-symbols-outlined">share</span>
          </button>
          <button 
            onClick={() => toggleFavorite(pet.id)}
            className={`flex items-center justify-center size-10 rounded-full backdrop-blur-md transition-colors ${isFav ? 'bg-white text-red-500' : 'bg-white/20 text-white hover:bg-white/30'}`}
          >
            <span className={`material-symbols-outlined ${isFav ? 'fill-1' : ''}`}>favorite</span>
          </button>
        </div>
      </div>

      <div className="@container w-full">
        <div className="relative h-96 w-full">
          <div 
            className="h-full w-full bg-cover bg-center" 
            style={{ backgroundImage: `url('${pet.image}')` }}
          ></div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="size-2 rounded-full bg-primary"></div>
            <div className="size-2 rounded-full bg-white/50"></div>
            <div className="size-2 rounded-full bg-white/50"></div>
            <div className="size-2 rounded-full bg-white/50"></div>
          </div>
        </div>
      </div>

      <div className="px-6 pt-6 pb-2">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{pet.name}</h1>
            <p className="text-neutral-500 dark:text-neutral-400 text-lg">{pet.breed}, {pet.age}</p>
          </div>
          <div className="flex items-center gap-1 text-primary">
            <span className="material-symbols-outlined text-xl">location_on</span>
            <span className="text-sm font-semibold">{pet.distance}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-6 py-4">
        {pet.traits.map((trait, index) => (
           <div key={index} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary border border-primary/20">
            <span className="material-symbols-outlined text-lg">
                {trait === 'Friendly' ? 'sentiment_satisfied' : 
                 trait === 'Vaccinated' ? 'vaccines' :
                 trait === 'Good with Kids' ? 'child_care' :
                 'home'}
            </span>
            <span className="text-sm font-medium">{trait}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 px-6 py-4">
        <div className="bg-background-light dark:bg-neutral-800/50 p-4 rounded-xl flex flex-col items-center justify-center">
          <span className="text-neutral-500 dark:text-neutral-400 text-xs font-medium uppercase tracking-wider">Gender</span>
          <span className="font-bold mt-1 text-neutral-800 dark:text-white">{pet.gender}</span>
        </div>
        <div className="bg-background-light dark:bg-neutral-800/50 p-4 rounded-xl flex flex-col items-center justify-center">
          <span className="text-neutral-500 dark:text-neutral-400 text-xs font-medium uppercase tracking-wider">Weight</span>
          <span className="font-bold mt-1 text-neutral-800 dark:text-white">{pet.weight}</span>
        </div>
        <div className="bg-background-light dark:bg-neutral-800/50 p-4 rounded-xl flex flex-col items-center justify-center">
          <span className="text-neutral-500 dark:text-neutral-400 text-xs font-medium uppercase tracking-wider">Health</span>
          <span className="font-bold mt-1 text-neutral-800 dark:text-white">{pet.health}</span>
        </div>
      </div>

      <div className="px-6 py-4">
        <h3 className="text-xl font-bold mb-3">About {pet.name}</h3>
        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
          {pet.description} <span className="text-primary font-medium cursor-pointer">Read More...</span>
        </p>
      </div>

      <div className="px-6 py-4 mb-32">
        <div className="flex items-center justify-between p-4 border border-neutral-100 dark:border-neutral-800 rounded-xl bg-white dark:bg-neutral-900 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="size-12 rounded-full overflow-hidden bg-neutral-200">
                {pet.shelter.avatar && <img className="w-full h-full object-cover" src={pet.shelter.avatar} alt="Shelter" />}
                {!pet.shelter.avatar && <div className="w-full h-full bg-primary/20 flex items-center justify-center text-primary font-bold">SH</div>}
            </div>
            <div>
              <p className="text-sm font-bold">{pet.shelter.name}</p>
              <p className="text-xs text-neutral-500">{pet.shelter.location}</p>
            </div>
          </div>
          <button className="bg-primary/10 dark:bg-primary/20 text-primary p-2 rounded-lg">
            <span className="material-symbols-outlined">chat_bubble</span>
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-6 bg-white/80 dark:bg-background-dark/80 backdrop-blur-lg border-t border-neutral-100 dark:border-neutral-800 flex gap-4 z-40">
        <button className="flex-1 h-14 bg-background-light dark:bg-neutral-800 text-neutral-800 dark:text-white font-bold rounded-xl flex items-center justify-center gap-2 border border-neutral-200 dark:border-neutral-700">
          <span className="material-symbols-outlined">call</span>
            Contact
        </button>
        <button 
          onClick={() => navigate(`/adopt/${pet.id}`)}
          className="flex-[2] h-14 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">pets</span>
            Adopt Me
        </button>
      </div>
    </div>
  );
};

export default PetDetail;
