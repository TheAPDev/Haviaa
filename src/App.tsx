import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';


import { supabase } from './supabaseClient';

function App() {
  useEffect(() => {
    // Test Supabase connection by fetching auth session
    async function testSupabaseConnection() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.error('Supabase connection error:', error);
        } else {
          console.log('Supabase connection successful:', data);
        }
      } catch (err) {
        console.error('Supabase connection failed:', err);
      }
    }
    testSupabaseConnection();
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;