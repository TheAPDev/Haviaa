import React from 'react';
import { Zap, Globe, Shield } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: 'Automatic matching.',
      description: 'We connect you to trusted maids in Hyderabad instantly',
      detail: '—no calling around.',
    },
    {
      icon: Globe,
      title: 'Convenient online.',
      description: 'Book, manage, and pay for your maid all in one',
      detail: 'safe, hassle-free site.',
    },
    {
      icon: Shield,
      title: 'Safe sources.',
      description: 'Every maid is background-checked',
      detail: 'for your peace of mind.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">
            Why Choose Haviaa?
          </h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group bg-cream/30 rounded-2xl p-8 text-center hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-beige/20"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-soft-blue/20 rounded-full mb-6 group-hover:bg-soft-blue/30 transition-colors duration-300">
                  <IconComponent className="w-8 h-8 text-navy" />
                </div>
                
                <h3 className="text-xl font-semibold text-navy mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-navy/70 mb-2 font-medium">
                  {feature.description}
                </p>
                
                <p className="text-navy/60 text-sm">
                  {feature.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;