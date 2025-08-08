import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const HeroSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleNotify = async () => {
    setStatus('');
    if (!email) {
      setStatus('Please enter a valid email address.');
      return;
    }
    // Insert email into Supabase table 'notifications'
    const { error } = await supabase.from('notifications').insert([{ email }]);
    if (error) {
      console.error('Supabase insert error:', error);
      setStatus('Failed to submit. Please try again.');
    } else {
      setStatus('Thank you! You will be notified.');
      setEmail('');
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-white to-soft-blue opacity-80"></div>
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/6489663/pexels-photo-6489663.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(1px)'
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-navy leading-tight">
            The Art of
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-navy to-soft-blue-dark">
              Effortless Living
            </span>
            <span className="block text-3xl md:text-4xl font-bold text-gold mt-6 bg-navy/10 px-6 py-3 rounded-full inline-block shadow-lg">
            </span>
            <span className="block text-3xl md:text-4xl font-bold text-black mt-6">
              Coming Soon
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-navy/80 font-light leading-relaxed max-w-2xl mx-auto">
            Premium, Vetted, and Reliable Home Services — Now in Hyderabad.
          </p>
          <div className="pt-8">
            <div className="max-w-md mx-auto">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-beige/20">
                <h3 className="text-lg font-semibold text-navy mb-4 text-center">
                  Stay Updated
                </h3>
                <div className="flex gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg border border-beige focus:ring-2 focus:ring-soft-blue/50 focus:border-soft-blue transition-colors duration-200 text-navy placeholder-navy/60"
                  />
                  <button
                    className="px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy/90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap"
                    onClick={handleNotify}
                  >
                    Get Notified
                  </button>
                </div>
                <p className="text-sm text-navy/60 text-center mt-3">
                  {status ? status : 'Be the first to know when we launch'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <svg
            className="w-6 h-6 text-navy/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;