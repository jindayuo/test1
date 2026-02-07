import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Message } from '../types';
import { api } from '../services/api';
import { usePetContext } from '../context/PetContext';

const Messages: React.FC = () => {
  const navigate = useNavigate();
  const { userId } = usePetContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, [userId]);

  const loadMessages = async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      const data = await api.messages.getByUserId(userId);
      setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#111811] dark:text-white min-h-screen">
      <div className="relative mx-auto max-w-[430px] min-h-screen bg-white dark:bg-background-dark shadow-2xl overflow-hidden flex flex-col pb-24">
        
        <header className="sticky top-0 z-20 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 pt-10">
          <div className="flex items-center p-4 justify-between">
            <button onClick={() => navigate(-1)} className="text-[#111811] dark:text-white p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">arrow_back_ios</span>
            </button>
            <h1 className="text-lg font-bold tracking-tight">Messages</h1>
            <button className="text-[#111811] dark:text-white p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
          
          <div className="px-4 pb-4">
            <div className="flex h-11 w-full items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 p-1">
              <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 bg-white dark:bg-gray-700 shadow-sm text-primary font-semibold text-sm transition-all">
                <span className="truncate">All Messages</span>
                <input defaultChecked className="hidden" name="tabs" type="radio" value="messages"/>
              </label>
              <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 text-gray-500 dark:text-gray-400 font-semibold text-sm transition-all hover:bg-white/50">
                <span className="truncate">Notifications</span>
                <input className="hidden" name="tabs" type="radio" value="notifications"/>
              </label>
            </div>
          </div>
          
          <div className="px-4 pb-3">
            <label className="relative flex items-center w-full">
              <span className="material-symbols-outlined absolute left-3 text-gray-400 text-[20px]">search</span>
              <input className="w-full h-10 pl-10 pr-4 rounded-xl border-none bg-gray-100 dark:bg-gray-800 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-gray-400 dark:text-white outline-none" placeholder="Search official chats" type="text"/>
            </label>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="space-y-2 p-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl animate-pulse">
                  <div className="h-14 w-14 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-gray-50 dark:divide-gray-800">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-center gap-4 px-4 py-4 cursor-pointer transition-colors ${msg.isOfficial ? 'bg-primary/5 dark:bg-primary/10 hover:bg-primary/10' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}>
                  
                  <div className="relative shrink-0">
                      {msg.avatar.startsWith('http') ? (
                          <div className="h-14 w-14 rounded-full bg-cover bg-center border border-gray-100 dark:border-gray-700" style={{backgroundImage: `url('${msg.avatar}')`}}></div>
                      ) : (
                          <div className={`h-14 w-14 rounded-full flex items-center justify-center border border-gray-100 dark:border-gray-700 ${msg.isOfficial ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-400'}`}>
                              <span className={`material-symbols-outlined text-3xl ${msg.sender === 'Adoption Support' ? 'text-admin-blue' : ''}`}>{msg.avatar}</span>
                          </div>
                      )}
                      {msg.isOfficial && <div className="absolute bottom-0 right-0 h-4 w-4 bg-primary border-2 border-white dark:border-background-dark rounded-full"></div>}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-[#111811] dark:text-white truncate">{msg.sender}</h3>
                        {msg.isOfficial && <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Official</span>}
                      </div>
                      <span className={`text-xs ${msg.isOfficial ? 'font-semibold text-primary' : 'text-gray-500'}`}>{msg.time}</span>
                    </div>
                    <p className={`text-sm line-clamp-1 ${msg.isOfficial ? 'font-semibold text-[#111811] dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>{msg.preview}</p>
                  </div>
                </div>
              ))}

              <div className="px-4 py-4 bg-gray-50 dark:bg-gray-800/30">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-gray-700">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/20 p-2 rounded-lg shrink-0">
                      <span className="material-symbols-outlined text-primary">task_alt</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm mb-1 text-[#111811] dark:text-white">Application Approved! 🐾</h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Your application for "Max" has been approved by the central committee. The shelter will contact you soon.</p>
                      <button className="w-full py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-primary/90 transition-all">View Official Status</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 py-4">
                  <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-primary">notifications_active</span>
                  </div>
                  <div className="flex-1">
                  <h4 className="font-bold text-sm text-[#111811] dark:text-white">New System Match</h4>
                  <p className="text-xs text-gray-500">A Golden Retriever puppy has been logged at Paws Haven.</p>
                  </div>
                  </div>
                  <div className="relative h-40 w-full rounded-xl overflow-hidden mb-2">
                  <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBfBmr9iHQVW-JPD9OjLb9Iz1ICYKL4EytE8lV3XU3iLi2e26sDh5kOxMqYl3Ag6x6mRUKhuLAmUNJKL4Z3GnWZiDwg4JKrARpiwoRiufx3aJI9zVkg0j0QFxPrTAnBkuY3nriGVIRiUdcJ7bLXIViDa0GGzljQXHyPbEk6ITMz1yMGopErqJF8zXl-qNtMdYre_rQ5dOa3cB97zARvdmUcMTaDqJ3wv1hQUc7n0ZXFinTg2LqlMk3fTI0d4rfRQIa91kbZmNfIom0K")'}}></div>
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold text-primary">OFFICIAL LOG</div>
                  </div>
              </div>

            </div>
          )}
          <div className="h-24"></div>
        </main>
      </div>
    </div>
  );
};

export default Messages;
