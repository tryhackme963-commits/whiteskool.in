import React from 'react';
import { playCyberClick } from '../utils/cyberAudio';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#04060d]/90 backdrop-blur-md text-sm text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        
        {/* Brand & Copyright */}
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 text-white font-black text-xs">
              W
            </span>
            <span className="font-black text-white text-lg tracking-tight">Whitehatskool</span>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-slate-400">
            © 2026 Whitehatskool. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <div className="font-semibold text-white">Quick Links</div>
          <div className="mt-3 flex flex-col gap-2 text-xs sm:text-sm">
            <a href="#home" onClick={playCyberClick} className="hover:text-red-400 transition-colors">Home</a>
            <a href="#courses" onClick={playCyberClick} className="hover:text-red-400 transition-colors">Courses</a>
            <a href="#bundle" onClick={playCyberClick} className="hover:text-red-400 transition-colors">Bundle Offer</a>
            <a href="#contact" onClick={playCyberClick} className="hover:text-red-400 transition-colors">Contact</a>
          </div>
        </div>

        {/* Disclaimer */}
        <div>
          <div className="font-semibold text-white">Disclaimer</div>
          <p className="mt-3 text-xs text-slate-400 leading-relaxed">
            These courses and materials are strictly for educational and security awareness purposes only.
          </p>
        </div>

      </div>
    </footer>
  );
};
