import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { usePetContext } from '../context/PetContext';

const AdoptionForm: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { userId } = usePetContext();
  const [hours, setHours] = useState(6);
  const [housingType, setHousingType] = useState('House');
  const [loading, setLoading] = useState(false);
  const [hasOtherPets, setHasOtherPets] = useState(true);
  const [formData, setFormData] = useState({
    full_name: '',
    phone: '',
    address: '',
    motivation: ''
  });

  const incrementHours = () => setHours(prev => Math.min(24, prev + 1));
  const decrementHours = () => setHours(prev => Math.max(0, prev - 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!id) {
      alert('Pet ID is required');
      return;
    }

    setLoading(true);
    try {
      await api.applications.create({
        user_id: userId,
        pet_id: id,
        full_name: formData.full_name,
        phone: formData.phone,
        address: formData.address,
        housing_type: housingType,
        daily_hours_min: hours,
        daily_hours_max: hours + 2,
        motivation: formData.motivation,
        has_other_pets: hasOtherPets
      });
      
      alert('Application Submitted Successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('Failed to submit application. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111811] dark:text-white antialiased">
      <div className="max-w-[480px] mx-auto min-h-screen flex flex-col relative bg-white dark:bg-[#1a2e1a] overflow-x-hidden">
        <header className="sticky top-0 z-20 flex items-center px-4 pt-12 pb-4 bg-white/90 dark:bg-[#1a2e1a]/90 backdrop-blur-md">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full bg-gray-100 dark:bg-zinc-800 text-[#111811] dark:text-white hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="flex-1 text-center text-lg font-bold tracking-tight pr-10">Application</h1>
        </header>

        <main className="flex-1 px-6 pt-4 pb-40">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Adoption Form</h2>
            <p className="text-gray-500 dark:text-gray-400">Please fill out all sections to complete your application.</p>
          </div>
          
          <form className="space-y-10" onSubmit={handleSubmit}>
            <section>
              <div className="flex items-center gap-2 mb-6">
                <div className="size-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">person</span>
                </div>
                <h3 className="text-xl font-bold">Personal Information</h3>
              </div>
              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold ml-1">Full Name</label>
                  <input 
                    className="w-full rounded-xl border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 focus:border-primary focus:ring-primary p-4 text-sm transition-colors outline-none" 
                    placeholder="John Doe" 
                    type="text"
                    value={formData.full_name}
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold ml-1">Phone Number</label>
                  <input 
                    className="w-full rounded-xl border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 focus:border-primary focus:ring-primary p-4 text-sm transition-colors outline-none" 
                    placeholder="+1 (555) 000-0000" 
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold ml-1">Address</label>
                  <textarea 
                    className="w-full rounded-xl border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 focus:border-primary focus:ring-primary p-4 text-sm transition-colors outline-none resize-none" 
                    placeholder="Street address, City, State, Zip Code" 
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    required
                  />
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-6">
                <div className="size-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">home</span>
                </div>
                <h3 className="text-xl font-bold">Home Environment</h3>
              </div>
              <div className="space-y-6">
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold ml-1">Housing type</label>
                  <div className="flex p-1 bg-gray-100 dark:bg-zinc-800 rounded-xl">
                    {['Apartment', 'House', 'Other'].map(type => (
                        <button 
                            key={type}
                            type="button"
                            onClick={() => setHousingType(type)}
                            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${housingType === type ? 'bg-white dark:bg-zinc-700 shadow-sm text-primary font-semibold' : 'text-gray-500'}`}
                        >
                            {type}
                        </button>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold ml-1">Daily time spent with pet</label>
                  <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-800/50 rounded-xl border border-gray-100 dark:border-zinc-800">
                    <button onClick={decrementHours} className="size-10 flex items-center justify-center bg-white dark:bg-zinc-700 rounded-full shadow-sm text-gray-500 hover:scale-110 transition-transform" type="button">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <div className="text-center">
                      <span className="text-xl font-bold">{hours}-{hours + 2}</span>
                      <span className="text-xs text-gray-500 block uppercase font-medium">Hours</span>
                    </div>
                    <button onClick={incrementHours} className="size-10 flex items-center justify-center bg-primary text-white rounded-full shadow-lg shadow-primary/30 hover:scale-110 transition-transform" type="button">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-6">
                <div className="size-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">history</span>
                </div>
                <h3 className="text-xl font-bold">Experience & History</h3>
              </div>
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold ml-1">Why do you want to adopt?</label>
                  <textarea 
                    className="w-full rounded-xl border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 focus:border-primary focus:ring-primary p-4 text-sm min-h-[120px] placeholder:text-gray-400 outline-none resize-none" 
                    placeholder="Tell us about your motivation and daily lifestyle..."
                    value={formData.motivation}
                    onChange={(e) => setFormData({...formData, motivation: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <label className="text-sm font-semibold ml-1">Do you have other pets?</label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={`relative flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-zinc-700 ${hasOtherPets ? 'border-primary bg-primary/5' : 'border-gray-100 dark:border-zinc-700 bg-white dark:bg-zinc-800'}`}>
                      <input 
                        checked={hasOtherPets} 
                        className="hidden peer" 
                        name="other_pets" 
                        type="radio" 
                        value="yes"
                        onChange={() => setHasOtherPets(true)}
                      />
                      <span className="text-sm font-semibold text-gray-500 peer-checked:text-primary">Yes, I do</span>
                      {hasOtherPets && (
                        <div className="absolute top-2 right-2">
                          <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                        </div>
                      )}
                    </label>
                    <label className={`relative flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-zinc-700 ${!hasOtherPets ? 'border-primary bg-primary/5' : 'border-gray-100 dark:border-zinc-700 bg-white dark:bg-zinc-800'}`}>
                      <input 
                        checked={!hasOtherPets}
                        className="hidden peer" 
                        name="other_pets" 
                        type="radio" 
                        value="no"
                        onChange={() => setHasOtherPets(false)}
                      />
                      <span className="text-sm font-semibold text-gray-500 peer-checked:text-primary">No</span>
                      {!hasOtherPets && (
                        <div className="absolute top-2 right-2">
                          <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </section>
            
            <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] p-6 bg-white/90 dark:bg-[#1a2e1a]/90 backdrop-blur-lg border-t border-gray-100 dark:border-zinc-800 z-30">
                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {loading ? 'Submitting...' : 'Submit Application'}
                </button>
                <div className="mt-4 h-1 w-32 bg-gray-200 dark:bg-zinc-700 mx-auto rounded-full"></div>
            </footer>
          </form>
        </main>
        
        <div className="absolute -top-24 -right-24 size-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -left-32 size-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      </div>
    </div>
  );
};

export default AdoptionForm;
