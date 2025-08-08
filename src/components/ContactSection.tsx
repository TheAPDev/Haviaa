import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 bg-white border-t border-beige/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">
            Get in Touch
          </h2>
          <p className="text-xl text-navy/70 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out to us through any of the channels below.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-soft-blue/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-soft-blue/30 transition-colors duration-300">
              <Phone className="w-8 h-8 text-navy" />
            </div>
            <h3 className="text-lg font-semibold text-navy mb-2">Phone</h3>
            <p className="text-navy/70">+91 9701153972</p>
          </div>
          
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-soft-blue/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-soft-blue/30 transition-colors duration-300">
              <Mail className="w-8 h-8 text-navy" />
            </div>
            <h3 className="text-lg font-semibold text-navy mb-2">Email</h3>
            <p className="text-navy/70">info@Uniqx.media</p>
          </div>
          
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-soft-blue/20 rounded-full flex items-center justify-center mb-4 group-hover:bg-soft-blue/30 transition-colors duration-300">
              <MapPin className="w-8 h-8 text-navy" />
            </div>
            <h3 className="text-lg font-semibold text-navy mb-2">Location</h3>
            <p className="text-navy/70">Hyderabad, Telangana</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;