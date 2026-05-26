import { useState } from 'react';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import FeaturedProfiles from './components/FeaturedProfiles';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Features from './components/Features';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import LoginPage from './components/login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // SHOW LOGIN PAGE FIRST
  if (!isLoggedIn) {
    return (
      <LoginPage onLogin={() => setIsLoggedIn(true)} /> 
    );
  }

  // AFTER LOGIN SHOW DASHBOARD
  return (
    <div className="min-h-screen bg-white overflow-hidden">

      {/* Header */}
      <Header />

      {/* Main Layout */}
      <div className="flex">

        {/* Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="flex-1 w-full overflow-hidden">

          <Hero />

          <FeaturedProfiles />

          <HowItWorks />

          <Testimonials />

          <Stats />

          <Features />

          <Newsletter />

          <Footer />

        </main>
      </div>
    </div>
  );
}

export default App;