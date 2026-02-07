import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import PetDetail from './pages/PetDetail';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Favorites from './pages/Favorites';
import AdoptionForm from './pages/AdoptionForm';
import BottomNav from './components/BottomNav';
import { PetProvider } from './context/PetContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <PetProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 flex justify-center">
          <div className="w-full max-w-[480px] bg-background-light dark:bg-background-dark min-h-screen shadow-2xl relative">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pet/:id" element={<PetDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/adopt/:id" element={<AdoptionForm />} />
            </Routes>
            <BottomNav />
          </div>
        </div>
      </Router>
    </PetProvider>
  );
};

export default App;