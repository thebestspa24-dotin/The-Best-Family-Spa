
import React from 'react';

const benefits = [
  { icon: 'fas fa-spa', title: 'Tranquil Expertise', description: 'offers personalized wellness through skilled treatments.' },
  { icon: 'fas fa-cogs', title: 'Tailored Wellness', description: 'Personalized wellness plans for your unique health goals.' },
  { icon: 'fas fa-award', title: 'Uncompromising Quality', description: 'We use only the finest products and techniques for superior results.' }
];

const BenefitCard: React.FC<{ icon: string; title: string; description: string; }> = ({ icon, title, description }) => (
  <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center transform hover:scale-105 transition-transform duration-300">
    <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-brand-pink flex items-center justify-center">
      <i className={`${icon} text-3xl text-white`}></i>
    </div>
    <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-200">{description}</p>
  </div>
);

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-brand-purple">
      <div className="container mx-auto px-6 lg:px-8 text-center text-white">
        <h3 className="text-lg font-semibold text-gray-200">Why choose us</h3>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-12">Experience The Essence Of Our Spa</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map(benefit => <BenefitCard key={benefit.title} {...benefit} />)}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
