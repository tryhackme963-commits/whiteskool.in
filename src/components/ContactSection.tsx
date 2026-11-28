import React from 'react';
import { CONTACT_SECTION } from '../data/courses';
import { MessageCircle } from 'lucide-react';
import { playCyberClick } from '../utils/cyberAudio';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#050811]/80 relative z-10 border-t border-white/10 cyber-grid overflow-hidden">
      {/* Ambient Green & Red Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-500/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 relative">
        
        <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          {CONTACT_SECTION.heading}
        </h2>

        <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
          {CONTACT_SECTION.subtitle}
        </p>

        <a
          href={CONTACT_SECTION.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={playCyberClick}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-4 text-base sm:text-lg font-bold text-white shadow-xl shadow-green-600/30 transition hover:from-green-500 hover:to-emerald-500 hover:scale-102 active:scale-95 border border-green-400/30"
        >
          <span className="w-3 h-3 rounded-full bg-white inline-block animate-ping" />
          <MessageCircle className="w-5 h-5" />
          <span>{CONTACT_SECTION.buttonText}</span>
        </a>

        <div className="mt-4 text-xs font-mono text-slate-400">
          Direct WhatsApp: +92 321 9022104 · Instant 24/7 Response
        </div>

      </div>
    </section>
  );
};
