
import React from 'react';

const stats = [
    { value: '10+', label: 'Years of Experience', icon: 'fas fa-users' },
    { value: '857', label: 'Wellness & Spa', icon: 'fas fa-cube' },
    { value: '20', label: 'Herbal Treatment', icon: 'fas fa-leaf' },
    { value: '1000+', label: 'Happy Clients', icon: 'fas fa-smile' }
];

const StatItem: React.FC<{ value: string; label: string; icon: string }> = ({ value, label, icon }) => (
    <div className="text-center p-4">
        <i className={`${icon} text-4xl mb-3 text-white/80`}></i>
        <p className="text-4xl font-bold">{value}</p>
        <p className="text-gray-200">{label}</p>
    </div>
);

const Stats: React.FC = () => {
    return (
        <section className="bg-brand-purple text-white py-16">
            <div className="container mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 divide-y-2 md:divide-y-0 md:divide-x-2 divide-white/20">
                   {stats.map((stat, index) => (
                       <StatItem key={index} {...stat} />
                   ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
