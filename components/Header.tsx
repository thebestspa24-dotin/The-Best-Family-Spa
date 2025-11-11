
import React from 'react';

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, isMenuOpen }) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
               <span className="text-xl font-bold text-lime-500">T</span>
              <span className="text-xl font-bold text-gray-800">The Best Family Saloon & Spa</span>
            </a>
          </div>
          <div className="md:hidden">
            <button
              onClick={onMenuToggle}
              className="p-2 rounded-md text-gray-700 hover:text-white hover:bg-brand-pink focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition duration-150 ease-in-out"
              aria-label="Main menu"
              aria-expanded="false"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                 {isMenuOpen ? (
                    <i className="fas fa-times text-2xl text-brand-pink"></i>
                 ) : (
                    <i className="fas fa-bars text-2xl text-brand-pink"></i>
                 )}
              </div>
            </button>
          </div>
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-8">
              <li><a href="#home" className="text-gray-600 hover:text-brand-purple font-medium">Home</a></li>
              <li><a href="#about" className="text-gray-600 hover:text-brand-purple font-medium">About Us</a></li>
              <li><a href="#services" className="text-gray-600 hover:text-brand-purple font-medium">Our Services</a></li>
              <li><a href="#testimonials" className="text-gray-600 hover:text-brand-purple font-medium">Testimonials</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-brand-purple font-medium">Contact Us</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
