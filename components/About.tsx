
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="w-full rounded-lg overflow-hidden mb-12 shadow-lg">
            <img src="https://picsum.photos/800/500?image=103" alt="Facial treatment" className="w-full h-full object-cover"/>
          </div>
          <h3 className="text-lg font-semibold text-gray-500">About Us</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Embark On A Journey With Our</h2>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-purple mb-6">Spa Visionaries</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We invite you to explore <span className="text-brand-purple font-semibold">innovative wellness experiences that transform traditional spa practices.</span>
          </p>
          <p className="text-gray-600 leading-relaxed">
            Discover a fusion of holistic treatments, cutting-edge technology, and sustainable practices designed to rejuvenate the body and mind. Join us in redefining relaxation and well-being, as we pave the way for a new era of self-care. Whether you're seeking a day of serenity or a comprehensive wellness program, our spa promises a transformative experience that nurtures both body and soul. Experience the epitome of luxury and let us elevate your self-care journey.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
