import React, { useState, useRef } from 'react';
import { Course, WHATSAPP_BASE_URL } from '../data/courses';
import { MessageCircle } from 'lucide-react';
import { playCyberClick, playHoverTick } from '../utils/cyberAudio';

interface CourseCardProps {
  course: Course;
  isCompact?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, isCompact = false }) => {
  const whatsappUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(course.whatsappText)}`;
  const cardRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateX = (0.5 - y) * 16;
    const rotateY = (x - 0.5) * 16;

    setTilt({
      rotateX,
      rotateY,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    playHoverTick();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 h-full select-none"
    >
      <article
        style={{
          transform: isHovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-6px) scale(1.01)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
          transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/65 backdrop-blur-xl shadow-[0_12px_40px_-10px_rgba(0,0,0,0.7)] hover:border-red-500/40 hover:shadow-[0_20px_50px_-10px_rgba(220,38,38,0.22)] active:scale-[0.985] flex flex-col justify-between h-full group"
      >
        {/* Dynamic 3D Glare Light Reflection */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 rounded-3xl"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(239, 68, 68, 0.16) 0%, transparent 65%)`,
            }}
          />
        )}

        <div>
          {/* Card Image */}
          <div className="relative overflow-hidden border-b border-white/5">
            <img
              className={`w-full object-cover transition-transform duration-500 group-hover:scale-104 ${isCompact ? 'h-44' : 'h-52'}`}
              alt={course.title}
              src={course.image}
              referrerPolicy="no-referrer"
            />
            {/* Cyber scanline overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
          </div>

          <div className="p-5 sm:p-6">
            {/* Price Badge in Frosted Neon */}
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-red-500/15 border border-red-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-400 font-mono shadow-[0_0_12px_rgba(239,68,68,0.2)]">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span>{course.priceDisplay}</span>
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug tracking-tight group-hover:text-red-400 transition-colors">
              {course.title}
            </h3>

            {/* Description */}
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-300/90 line-clamp-3">
              {course.description}
            </p>
          </div>
        </div>

        {/* 1-Tap Direct WhatsApp Action Button */}
        <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 relative z-20">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playCyberClick}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 px-5 py-3.5 text-sm font-bold text-white transition-all shadow-lg shadow-red-600/30 border border-red-500/30 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-white/90" />
            <span>Learn More</span>
          </a>
        </div>
      </article>
    </div>
  );
};
