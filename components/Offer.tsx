
import React from 'react';

const Offer: React.FC = () => {
  return (
    <section className="py-20 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1200/800?image=355')" }}>
      <div className="container mx-auto px-6 lg:px-8 flex justify-center items-center">
        <div className="relative bg-black bg-opacity-40 text-white text-center p-8 md:p-16 rounded-2xl border-2 border-white/50 backdrop-blur-sm max-w-3xl">
          <h3 className="text-lg font-semibold text-gray-200">Special Offer</h3>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-4">Get The Best Offer</h2>
          <p className="text-3xl md:text-5xl font-bold mb-8">40% Cut Off On This Month</p>
          <a href="#booking" className="inline-block bg-brand-purple text-white font-bold py-4 px-10 rounded-full hover:bg-brand-purple-dark transition duration-300 transform hover:scale-105 shadow-lg">
            Make Appointment
          </a>
        </div>
      </div>
    </section>
  );
};

export default Offer;
