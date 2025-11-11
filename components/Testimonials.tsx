import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "The Best Family Spa is a hidden gem! The deep tissue massage I received worked wonders on my sore back, and the hot stone treatment felt heavenly. The staff was incredibly friendly and professional, and the facility was spotless. The attention to detail, from the aromatherapy oils to the fluffy robes, made the experience unforgettable. Highly recommend for anyone needing to unwind.",
    author: "Sourabh Vishwakarma"
  },
  {
    quote: "I visited The Best Family Spa for a facial and body scrub, and I was blown away by the experience. The esthetician took the time to assess my skin and suggested a treatment that left my face glowing. The body scrub was invigorating, and my skin has never felt smoother. The entire spa was immaculately clean, and the staff ensured my comfort at every step. It was a luxurious and pampering experience.",
    author: "Priyanka"
  },
  {
    quote: "I had the most relaxing day at The Best Family Spa! From the moment I walked in, the ambiance was so calming, with soft music and soothing scents. The massage therapist was highly skilled and customized my massage to focus on my problem areas. After the massage, I enjoyed their herbal tea in the serene lounge area. This was exactly the break I needed. I will definitely be back!",
    author: "Nitya"
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8 text-center">
        <h3 className="text-lg font-semibold text-gray-500">Testimonial</h3>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">What They Say</h2>
        <h2 className="text-3xl md:text-4xl font-bold text-brand-purple mb-6">About Us ?</h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-12">
          Customers rave about our exceptional service, quality, and attention to detail. Their satisfaction speaks for itself!
        </p>

        <div className="relative max-w-3xl mx-auto h-80 md:h-72">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="bg-brand-gray border border-brand-purple/20 rounded-2xl shadow-lg p-8 md:p-10 h-full flex flex-col justify-center items-center">
                <p className="text-gray-600 italic text-lg mb-6">"{testimonial.quote}"</p>
                <p className="font-bold text-gray-800 text-lg">- {testimonial.author}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 mx-2 rounded-full transition-colors duration-300 ${
                index === currentIndex ? 'bg-brand-purple' : 'bg-gray-300'
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;