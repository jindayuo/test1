import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen pb-24">
      <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-[480px] mx-auto bg-white dark:bg-background-dark shadow-xl">
        {/* Top App Bar */}
        <div className="flex items-center bg-white dark:bg-background-dark p-4 pt-10 pb-2 justify-between sticky top-0 z-10">
          <div className="text-slate-900 dark:text-white flex size-12 shrink-0 items-center justify-start cursor-pointer" onClick={() => navigate(-1)}>
            <span className="material-symbols-outlined text-[28px]">arrow_back</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-display">Profile</h2>
          <div className="flex w-12 items-center justify-end">
            <button className="flex items-center justify-center rounded-xl h-10 w-10 bg-transparent text-slate-900 dark:text-white">
              <span className="material-symbols-outlined text-[24px]">share</span>
            </button>
          </div>
        </div>

        {/* Profile Header Section */}
        <div className="flex p-6 @container">
          <div className="flex w-full flex-col gap-5 items-center">
            <div className="flex gap-4 flex-col items-center">
              <div className="relative">
                <div 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 border-4 border-primary/20" 
                  style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwnQjLIzH7QeL0Ca3KzfYwquvSiLpkQ1AO3RSJZxo_TAn9kOfEo-gx-g1CiJdC1zSsyD9dTXf6ug7qwP5z-t8LznMJci73ydcpZ7C8BHkJw2qJhWKeCnPaTJCmwQrqtADiEdMv27nCNmpo-r_YFALGFhd4HFZs8PiKjpLpiDQVkqfD11UaaGGyP_aUKgXm8pHcDlbDAbNhJzRCeoEHKxtdRlKb-pVgVYxdy_YUzGl1JkfJ1fW3-c8zzX-RM79bd1UjJ8yil6KUIs2y')` }}
                ></div>
                <div className="absolute bottom-1 right-1 bg-primary text-white p-1.5 rounded-full border-4 border-white dark:border-background-dark flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center">
                <p className="text-slate-900 dark:text-white text-[24px] font-bold leading-tight tracking-[-0.015em] text-center font-display">Alex Johnson</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal text-center">Brooklyn, NY</p>
                </div>
              </div>
            </div>
            <button className="flex min-w-[140px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-11 px-6 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              <span className="truncate">Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Stat Bar */}
        <div className="flex px-4 py-2 gap-3">
          <div className="flex flex-1 flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 dark:bg-primary/10 p-4 items-center text-center">
            <p className="text-slate-900 dark:text-white tracking-light text-2xl font-bold leading-tight font-display">12</p>
            <div className="flex items-center gap-2">
              <p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-normal uppercase tracking-wider">Favorites</p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 dark:bg-primary/10 p-4 items-center text-center">
            <p className="text-slate-900 dark:text-white tracking-light text-2xl font-bold leading-tight font-display">5</p>
            <div className="flex items-center gap-2">
              <p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-normal uppercase tracking-wider">Following</p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 dark:bg-primary/10 p-4 items-center text-center">
            <p className="text-slate-900 dark:text-white tracking-light text-2xl font-bold leading-tight font-display">1</p>
            <div className="flex items-center gap-2">
              <p className="text-slate-600 dark:text-slate-400 text-xs font-medium leading-normal uppercase tracking-wider">Adoptions</p>
            </div>
          </div>
        </div>

        {/* Menu List Section */}
        <div className="mt-6 px-4">
          <h3 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] pb-3 px-1 font-display">Account Activity</h3>
          <div className="flex flex-col gap-1">
            <MenuLocation 
              icon="assignment" 
              title="My Applications" 
              subtitle="Track your pet adoption requests"
              badge="2 Updates"
            />
            <MenuLocation 
              icon="volunteer_activism" 
              title="Donation History" 
              subtitle="Your support to local shelters"
            />
            <MenuLocation 
              icon="bookmark_heart" 
              title="Adopted Pet Journal" 
              subtitle="Stories and photos of your pets"
            />
            <MenuLocation 
              icon="settings" 
              title="Settings" 
              subtitle="Preferences and security"
              isGray
            />
          </div>
        </div>

        {/* Logout Button */}
        <div className="p-6 mt-4">
          <button className="w-full py-3 px-4 border border-red-100 dark:border-red-900/30 text-red-500 dark:text-red-400 text-sm font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
            <span className="material-symbols-outlined text-[20px]">logout</span>
              Log Out
          </button>
        </div>
        
        {/* Footer Padding for Tab Bar */}
        <div className="h-20"></div>
      </div>
    </div>
  );
};

interface MenuLocationProps {
  icon: string;
  title: string;
  subtitle: string;
  badge?: string;
  isGray?: boolean;
}

const MenuLocation: React.FC<MenuLocationProps> = ({ icon, title, subtitle, badge, isGray }) => (
  <div className="flex items-center gap-4 bg-white dark:bg-background-dark/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 p-3 rounded-xl cursor-pointer transition-colors group mt-2">
    <div className={`${isGray ? 'text-slate-400 bg-slate-100 dark:bg-slate-800' : 'text-primary bg-primary/15'} flex items-center justify-center rounded-xl shrink-0 size-11`}>
      <span className="material-symbols-outlined text-[24px]">{icon}</span>
    </div>
    <div className="flex flex-1 flex-col">
      <p className="text-slate-900 dark:text-white text-base font-semibold leading-normal font-display">{title}</p>
      <p className="text-slate-500 dark:text-slate-400 text-xs">{subtitle}</p>
    </div>
    <div className="shrink-0 flex items-center gap-2">
      {badge && <div className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tight">{badge}</div>}
      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
    </div>
  </div>
);

export default Profile;