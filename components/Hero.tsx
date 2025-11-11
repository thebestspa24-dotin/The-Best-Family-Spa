import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://storage.googleapis.com/aistudio-project-b123-assets/e5e2b027-7275-4d7a-85d0-25095d3c907b')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 p-4 text-white">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 animate-fade-in-down">Welcome to The Best Family Saloon & Spa</h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 animate-fade-in-up">Unveil Your Inner Glow with Our Spa Retreat. We offer a variety of services such as massages, facials, body treatments, and wellness therapies in Best spa in Indore</p>
        <a href="#about" className="inline-block bg-transparent border-2 border-white text-white font-semibold py-3 px-8 rounded-full hover:bg-white hover:text-brand-purple transition duration-300 transform hover:scale-105">
          Explore More
        </a>
      </div>
    </section>
  );
};

export default Hero;