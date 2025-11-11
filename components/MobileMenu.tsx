import React from 'react';

interface MobileMenuProps {
  isOpen: boolean;
  onMenuToggle: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onMenuToggle }) => {
  return (
    <div
      className={`fixed inset-0 z-40 bg-white transform ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } transition-transform duration-300 ease-in-out md:hidden`}
    >
      <div className="pt-24 pb-8 px-6 h-full overflow-y-auto">
        <nav className="flex flex-col space-y-6 mb-12">
          <a href="#home" onClick={onMenuToggle} className="text-2xl font-semibold text-gray-700 hover:text-brand-purple">Home</a>
          <a href="#about" onClick={onMenuToggle} className="text-2xl font-semibold text-gray-700 hover:text-brand-purple">About Us</a>
          <a href="#services" onClick={onMenuToggle} className="text-2xl font-semibold text-gray-700 hover:text-brand-purple">Our Services</a>
          <a href="#testimonials" onClick={onMenuToggle} className="text-2xl font-semibold text-gray-700 hover:text-brand-purple">Testimonials</a>
          <a href="#contact" onClick={onMenuToggle} className="text-2xl font-semibold text-gray-700 hover:text-brand-purple">Contact Us</a>
        </nav>
        
        <div className="border-t border-gray-200 pt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-600">
                <p className="flex items-center"><i className="fas fa-phone mr-3 text-brand-purple"></i> 9717265992</p>
                <p className="flex items-center"><i className="fas fa-mobile-alt mr-3 text-brand-purple"></i> +91 8962315759</p>
                <p className="flex items-start"><i className="fas fa-map-marker-alt mr-3 mt-1 text-brand-purple"></i> 4th floor, Shagun Tower, Above Apna Sweets, Vijay Nagar Square, Indore</p>
            </div>
        </div>

        <div className="border-t border-gray-200 pt-8 mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Subscribe</h3>
            <form className="flex">
                <input type="email" placeholder="Your Email Here" className="w-full px-4 py-3 border border-r-0 border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-brand-purple" />
                <button type="submit" className="px-5 py-3 bg-brand-pink text-white rounded-r-md hover:bg-opacity-90">
                    <i className="fas fa-paper-plane"></i>
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;