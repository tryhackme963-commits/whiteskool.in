import React from 'react';
import { BUNDLE_DETAILS, WHATSAPP_BASE_URL } from '../data/courses';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { playCyberClick } from '../utils/cyberAudio';

export const BundleSection: React.FC = () => {
  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(BUNDLE_DETAILS.whatsappText)}`;

  return (
    <section id="bundle" className="py-16 sm:py-24 bg-[#050811]/80 relative z-10 cyber-grid border-b border-white/10 overflow-hidden">
      {/* Ambient Red Glow in Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-red-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative">
        <div className="overflow-hidden rounded-3xl border border-red-500/30 bg-slate-900/60 backdrop-blur-2xl p-8 sm:p-12 shadow-[0_20px_60px_-15px_rgba(220,38,38,0.2)]">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            
            {/* Left Box: Value Proposition */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 border border-red-500/30 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-red-400 font-mono shadow-[0_0_12px_rgba(239,68,68,0.2)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{BUNDLE_DETAILS.badge}</span>
              </span>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl leading-tight">
                {BUNDLE_DETAILS.heading}
              </h2>

              <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
                {BUNDLE_DETAILS.subtitle}
              </p>

              {/* Inclusions checklist */}
              <div className="mt-6 flex flex-wrap gap-4 text-xs font-medium text-slate-300">
                <span className="flex items-center gap-1.5 text-red-400">
                  <ShieldCheck className="w-4 h-4" /> All 9 Specialized Courses
                </span>
                <span className="flex items-center gap-1.5 text-red-400">
                  <Zap className="w-4 h-4" /> Free Tools & Scripts Vault
                </span>
                <span className="flex items-center gap-1.5 text-red-400">
                  <Sparkles className="w-4 h-4" /> 1-on-1 WhatsApp Guidance
                </span>
              </div>
            </div>

            {/* Right Box: 3D Frosted Price Card */}
            <div className="rounded-3xl bg-slate-950/70 border border-white/10 p-6 sm:p-8 text-center shadow-2xl relative group">
              <div className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400 font-mono">
                Bundle Price
              </div>

              <div className="mt-3 text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400 font-mono tabular-nums tracking-tight">
                {BUNDLE_DETAILS.priceDisplay}
              </div>

              {/* Old value line-through: Rs 9500 */}
              <div className="mt-2 text-sm text-slate-400 line-through font-mono">
                {BUNDLE_DETAILS.regularValueText}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playCyberClick}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 px-6 py-3.5 font-bold text-white transition-all shadow-xl shadow-red-600/30 border border-red-500/40 active:scale-95 text-sm sm:text-base"
                >
                  <span>Claim Offer</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
