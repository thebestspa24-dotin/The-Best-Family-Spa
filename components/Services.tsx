
import React from 'react';

const services = [
  { name: 'Swedish Massage', img: 'https://picsum.photos/600/400?image=219' },
  { name: 'Aromatherapy Bliss', img: 'https://picsum.photos/600/400?image=431' },
  { name: 'Balinese Massage', img: 'https://picsum.photos/600/400?image=1054' },
  { name: 'Lomi Lomi Massage', img: 'https://picsum.photos/600/400?image=21' },
  { name: 'Deep Tissue', img: 'https://picsum.photos/600/400?image=1074' },
  { name: 'Healing Touch', img: 'https://picsum.photos/600/400?image=365' },
  { name: 'Four Hand Massage', img: 'https://picsum.photos/600/400?image=163' },
  { name: 'Couple Spa', img: 'https://picsum.photos/600/400?image=177' }
];

const ServiceCard: React.FC<{ name: string; img: string }> = ({ name, img }) => (
  <div className="relative rounded-xl overflow-hidden shadow-lg group transform hover:-translate-y-2 transition-transform duration-300">
    <img src={img} alt={name} className="w-full h-80 object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="text-2xl font-bold text-white">
        <span className="relative inline-block after:content-[''] after:absolute after:w-full after:h-0.5 after:bottom-0 after:left-0 after:bg-white after:transform after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:scale-x-100">
          {name}
        </span>
      </h3>
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-brand-gray">
      <div className="container mx-auto px-6 lg:px-8 text-center">
        <h3 className="text-lg font-semibold text-gray-500">Services</h3>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Step Into Luxury At Our</h2>
        <h2 className="text-3xl md:text-4xl font-bold text-brand-purple mb-6">Premier Spa Haven</h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-12">
          We offers an unparalleled escape into relaxation and rejuvenation. Indulge in exquisite treatments designed to pamper your senses, featuring tranquil settings, personalized service, and high-quality products.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => <ServiceCard key={service.name} {...service} />)}
        </div>
      </div>
    </section>
  );
};

export default Services;
