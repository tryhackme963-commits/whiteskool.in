import React from 'react';
import { WHATSAPP_BASE_URL } from '../data/courses';
import { playCyberClick } from '../utils/cyberAudio';
import { Shield, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative z-10 overflow-hidden bg-[#050811]/75 cyber-grid border-b border-white/10 py-16 sm:py-24">
      {/* Ambient Cyber Lighting Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8 items-center relative">
        
        {/* Left Column: Heading & Value Proposition */}
        <div className="flex flex-col justify-center">
          {/* Cyber Status Kicker */}
          <div className="inline-flex items-center gap-2 text-xs font-mono text-red-400 mb-4 tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
            <span>Digital Security & Ethical Defense Academy</span>
          </div>

          <h1 className="max-w-2xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-rose-300">Whitehatskool</span>, where digital security starts with real-world awareness.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
            Learn practical mobile safety, ethical hacking awareness, and defense-first techniques through hands-on lessons built to help you protect your data, devices, and online identity.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#courses"
              onClick={playCyberClick}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-7 py-3.5 font-bold text-white shadow-xl shadow-red-600/30 border border-red-500/40 transition hover:from-red-500 hover:to-red-600 active:scale-95"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={`${WHATSAPP_BASE_URL}?text=Hello%20Whitehat`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playCyberClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-slate-900/60 backdrop-blur-md px-7 py-3.5 font-bold text-slate-200 transition hover:border-red-500/50 hover:text-white shadow-lg active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-green-400" />
              <span>Contact on WhatsApp</span>
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="mt-10 flex items-center gap-6 text-xs text-slate-400 font-mono border-t border-white/10 pt-6">
            <div>
              <span className="text-white font-bold text-sm block">9 Courses</span>
              <span>Defense Curriculum</span>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-red-400 font-bold text-sm block">100% Practical</span>
              <span>Real Attack Vectors</span>
            </div>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-emerald-400 font-bold text-sm block">PKR Pricing</span>
              <span>Local Payment Support</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Graphic with 3D Glass Frame */}
        <div className="relative perspective-1000">
          <div className="overflow-hidden rounded-3xl border border-red-500/20 bg-slate-900/50 backdrop-blur-xl p-3.5 shadow-[0_20px_50px_rgba(220,38,38,0.12)] relative group transition-transform duration-500 hover:rotate-1">
            <img
              className="h-[380px] sm:h-[430px] w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-102"
              alt="WHITEHAT SKOOL - 1"
              src="/images/cloned/course_img_0.png"
              referrerPolicy="no-referrer"
            />
            {/* Subtle glass reflection overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-red-500/10 pointer-events-none rounded-3xl" />
          </div>
        </div>

      </div>
    </section>
  );
};
