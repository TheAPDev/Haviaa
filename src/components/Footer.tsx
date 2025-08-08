import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-serif font-bold mb-2">Haviaa</h3>
            <p className="text-white/70">
              Hyderabad's Own — Powered by Trust.
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="text-center md:text-right">
              <p className="text-white/70">
                © 2025 Haviaa.com. All rights reserved.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/20 text-center">
          <p className="text-white/60 text-sm">
            Premium home services you can trust, delivered with care and professionalism.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;