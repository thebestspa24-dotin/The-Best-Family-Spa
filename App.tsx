
import React, { useState } from 'react';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Offer from './components/Offer';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import Booking from './components/Booking';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="bg-brand-gray text-gray-800 font-sans">
      <Header onMenuToggle={toggleMenu} isMenuOpen={isMenuOpen} />
      <MobileMenu isOpen={isMenuOpen} onMenuToggle={toggleMenu} />
      <main>
        <Hero />
        <About />
        <Services />
        <Offer />
        <WhyChooseUs />
        <Testimonials />
        <Stats />
        <Booking />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default App;
