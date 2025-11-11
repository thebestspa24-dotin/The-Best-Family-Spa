
import React from 'react';

const Booking: React.FC = () => {
  return (
    <section id="booking" className="py-20 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1200/800?image=26')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative container mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center text-white mb-12">
                <h3 className="text-lg font-semibold text-gray-200">Contact With Us</h3>
                <h2 className="text-4xl md:text-5xl font-bold mt-2">Book Appointment</h2>
            </div>
            <form className="max-w-2xl mx-auto bg-black/30 backdrop-blur-md p-8 rounded-lg space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b-2 border-white/50 text-white placeholder-gray-300 p-3 focus:outline-none focus:border-brand-pink transition" />
                    <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b-2 border-white/50 text-white placeholder-gray-300 p-3 focus:outline-none focus:border-brand-pink transition" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <select className="w-full bg-transparent border-b-2 border-white/50 text-white p-3 focus:outline-none focus:border-brand-pink transition appearance-none custom-select">
                        <option className="text-gray-800">Select Services</option>
                        <option className="text-gray-800">Swedish Massage</option>
                        <option className="text-gray-800">Deep Tissue Massage</option>
                        <option className="text-gray-800">Facial Treatment</option>
                    </select>
                    <input type="date" className="w-full bg-transparent border-b-2 border-white/50 text-white p-3 focus:outline-none focus:border-brand-pink transition" />
                </div>
                <div>
                    <textarea placeholder="Write a Message" rows={4} className="w-full bg-transparent border-b-2 border-white/50 text-white placeholder-gray-300 p-3 focus:outline-none focus:border-brand-pink transition"></textarea>
                </div>
                <div>
                    <button type="submit" className="w-full bg-brand-purple text-white font-bold py-4 px-10 rounded-full hover:bg-brand-purple-dark transition duration-300 transform hover:scale-105 shadow-lg">
                        BOOK NOW
                    </button>
                </div>
            </form>
        </div>
        <style>{`
          .custom-select {
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23fff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
            background-position: right 0.5rem center;
            background-repeat: no-repeat;
            background-size: 1.5em 1.5em;
            padding-right: 2.5rem;
          }
          input[type="date"]::-webkit-calendar-picker-indicator {
            filter: invert(1);
          }
        `}</style>
    </section>
  );
};

export default Booking;
