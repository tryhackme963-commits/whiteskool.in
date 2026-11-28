import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { toggleSound, isSoundMuted, playCyberClick } from '../utils/cyberAudio';

export const Navbar: React.FC = () => {
  const [muted, setMuted] = useState(isSoundMuted());

  const handleSoundToggle = () => {
    const isNowEnabled = toggleSound();
    setMuted(!isNowEnabled);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#060a14]/85 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        
        {/* Brand Logo Lockup */}
        <a 
          href="#home" 
          onClick={playCyberClick}
          className="flex items-center gap-2.5 text-lg font-black tracking-tight text-white group"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-white font-black shadow-lg shadow-red-600/30 group-hover:scale-105 border border-red-500/30 transition-transform">
            W
          </span>
          <span className="font-extrabold text-white text-xl tracking-tight flex items-center gap-2">
            <span>Whitehatskool</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <a 
            href="#home" 
            onClick={playCyberClick}
            className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors"
          >
            Home
          </a>
          <a 
            href="#courses" 
            onClick={playCyberClick}
            className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors"
          >
            Courses
          </a>
          <a 
            href="#bundle" 
            onClick={playCyberClick}
            className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors"
          >
            Bundle (Rs 3999)
          </a>
          <a 
            href="#contact" 
            onClick={playCyberClick}
            className="text-sm font-medium text-slate-300 hover:text-red-400 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Action Buttons & Sound Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Cyber Audio FX Toggle */}
          <button
            onClick={handleSoundToggle}
            className={`p-2 rounded-xl border transition-all text-xs flex items-center gap-1.5 ${
              muted 
                ? 'bg-slate-900/60 border-slate-800 text-slate-500 hover:text-slate-300' 
                : 'bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.15)]'
            }`}
            title={muted ? 'Enable Cyber UI Sound FX' : 'Mute Cyber UI Sound FX'}
            aria-label="Toggle Sound Effects"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
            <span className="hidden lg:inline text-[11px] font-mono">{muted ? 'Muted' : 'Sound ON'}</span>
          </button>

          <a
            href="#contact"
            onClick={playCyberClick}
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-red-600/25 border border-red-500/40 transition hover:from-red-500 hover:to-red-600 active:scale-95"
          >
            Enroll Now
          </a>
        </div>

      </div>
    </header>
  );
};
