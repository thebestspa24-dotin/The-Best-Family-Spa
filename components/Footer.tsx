import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-purple-dark text-gray-300">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <h3 className="text-xl font-bold text-white mb-4">The Best Family Saloon & Spa</h3>
            <p className="text-gray-400">
              We offers a variety of services such as massages, facials, body treatments, and wellness therapies.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#services" className="hover:text-white">Our Services</a></li>
              <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
              <li><a href="#booking" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">Contact Us</h3>
            <div className="space-y-3">
                <p className="flex items-center"><i className="fas fa-phone mr-3 text-brand-pink"></i> 9717265992</p>
                <p className="flex items-center"><i className="fas fa-mobile-alt mr-3 text-brand-pink"></i> +91 8962315759</p>
                <p className="flex items-start"><i className="fas fa-map-marker-alt mr-3 mt-1 text-brand-pink"></i> 4th floor, Shagun Tower, Above Apna Sweets, Vijay Nagar Square, Indore</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">Subscribe</h3>
            <form className="flex">
                <input type="email" placeholder="Your Email Here" className="w-full px-4 py-3 bg-gray-700 border border-r-0 border-gray-600 text-white rounded-l-md focus:outline-none focus:ring-2 focus:ring-brand-purple" />
                <button type="submit" className="px-5 py-3 bg-brand-pink text-white rounded-r-md hover:bg-opacity-90">
                    <i className="fas fa-paper-plane"></i>
                </button>
            </form>
          </div>
        </div>
      </div>
      <div className="bg-black/20 py-4">
        <div className="container mx-auto px-6 text-center text-gray-400 text-sm">
          Copyright 2024 &copy; All Right Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;