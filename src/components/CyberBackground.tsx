import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  pulse: number;
  pulseSpeed: number;
  angle: number;
  angleSpeed: number;
  color: string;
  type: 'dot' | 'cross' | 'ring';
}

export const CyberSkull: React.FC<{
  className?: string;
  size?: number;
  accentColor?: string;
  tag?: string;
}> = ({
  className = '',
  size = 140,
  accentColor = '#ef4444',
  tag = 'SYS//0x9A',
}) => {
  return (
    <div
      style={{ width: size, height: size * 1.15 }}
      className={`relative select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 180 205"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_15px_rgba(239,68,68,0.35)] transition-all duration-700"
      >
        <defs>
          <filter id={`skullGlow-${size}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`skullGrad-${size}`} x1="0" y1="0" x2="180" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f87171" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ef4444" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0.75" />
          </linearGradient>
        </defs>

        {/* 1. HUD Targeting Corner Brackets */}
        <path d="M 12 28 L 12 12 L 28 12" stroke={accentColor} strokeWidth="1.5" opacity="0.8" />
        <path d="M 168 28 L 168 12 L 152 12" stroke={accentColor} strokeWidth="1.5" opacity="0.8" />
        <path d="M 12 178 L 12 194 L 28 194" stroke={accentColor} strokeWidth="1.5" opacity="0.8" />
        <path d="M 168 178 L 168 194 L 152 194" stroke={accentColor} strokeWidth="1.5" opacity="0.8" />

        {/* 2. Cyber Skull Cranium Outer Shell */}
        <path
          d="M 90 20 
             C 42 20, 24 50, 24 86 
             C 24 108, 34 122, 45 132 
             L 50 166 
             C 50 174, 56 180, 64 180 
             L 116 180 
             C 124 180, 130 174, 130 166 
             L 135 132 
             C 146 122, 156 108, 156 86 
             C 156 50, 138 20, 90 20 Z"
          fill="rgba(10, 16, 30, 0.7)"
          stroke={`url(#skullGrad-${size})`}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* 3. Forehead Circuit Facets & Central Micro-Node */}
        <polygon
          points="90,34 102,44 102,58 90,66 78,58 78,44"
          stroke="rgba(248, 113, 113, 0.7)"
          strokeWidth="1.4"
          fill="rgba(239, 68, 68, 0.15)"
        />
        <circle cx="90" cy="50" r="3" fill={accentColor} />

        {/* Circuit traces radiating out */}
        <path
          d="M 90 20 L 90 34 
             M 78 50 L 52 50 L 42 62 
             M 102 50 L 128 50 L 138 62
             M 90 66 L 90 78"
          stroke="rgba(248, 113, 113, 0.55)"
          strokeWidth="1.4"
          strokeDasharray="3 2"
        />

        {/* 4. Angular Cyber Eye Sockets */}
        {/* Left Sockets */}
        <polygon
          points="52,82 80,91 74,112 46,102"
          fill="rgba(5, 8, 17, 0.95)"
          stroke="rgba(239, 68, 68, 0.8)"
          strokeWidth="1.8"
        />
        {/* Right Sockets */}
        <polygon
          points="128,82 100,91 106,112 134,102"
          fill="rgba(5, 8, 17, 0.95)"
          stroke="rgba(239, 68, 68, 0.8)"
          strokeWidth="1.8"
        />

        {/* Glowing Ocular Sensor Core Pupils */}
        <g className="animate-skull-eyes">
          {/* Left Eye Pupil */}
          <circle cx="63" cy="97" r="4.5" fill={accentColor} filter={`url(#skullGlow-${size})`} />
          <circle cx="63" cy="97" r="1.8" fill="#ffffff" />

          {/* Right Eye Pupil */}
          <circle cx="117" cy="97" r="4.5" fill={accentColor} filter={`url(#skullGlow-${size})`} />
          <circle cx="117" cy="97" r="1.8" fill="#ffffff" />
        </g>

        {/* Eye Reticle Target Crosshair (Right Eye) */}
        <circle
          cx="117"
          cy="97"
          r="16"
          stroke={accentColor}
          strokeWidth="1"
          strokeDasharray="4 3"
          opacity="0.6"
        />
        <line x1="117" y1="77" x2="117" y2="117" stroke={accentColor} strokeWidth="0.8" opacity="0.4" />
        <line x1="97" y1="97" x2="137" y2="97" stroke={accentColor} strokeWidth="0.8" opacity="0.4" />

        {/* 5. Cyber Nasal Cavity (Inverted Triangle Notch) */}
        <polygon
          points="90,110 83,126 97,126"
          fill="rgba(239, 68, 68, 0.25)"
          stroke="rgba(248, 113, 113, 0.7)"
          strokeWidth="1.6"
        />
        <line x1="90" y1="114" x2="90" y2="126" stroke={accentColor} strokeWidth="1.4" />

        {/* Cheekbone Tech Accents */}
        <path d="M 36 100 L 44 108 L 40 120" stroke="rgba(248, 113, 113, 0.4)" strokeWidth="1.2" />
        <path d="M 144 100 L 136 108 L 140 120" stroke="rgba(248, 113, 113, 0.4)" strokeWidth="1.2" />

        {/* 6. Cyber Jaw / Vocoder Teeth Grid */}
        <rect
          x="58"
          y="140"
          width="64"
          height="18"
          rx="2"
          fill="rgba(5, 8, 17, 0.85)"
          stroke="rgba(239, 68, 68, 0.7)"
          strokeWidth="1.4"
        />
        <line x1="68" y1="140" x2="68" y2="158" stroke="rgba(248, 113, 113, 0.6)" strokeWidth="1.4" />
        <line x1="77" y1="140" x2="77" y2="158" stroke="rgba(248, 113, 113, 0.6)" strokeWidth="1.4" />
        <line x1="86" y1="140" x2="86" y2="158" stroke="rgba(248, 113, 113, 0.6)" strokeWidth="1.4" />
        <line x1="94" y1="140" x2="94" y2="158" stroke="rgba(248, 113, 113, 0.6)" strokeWidth="1.4" />
        <line x1="103" y1="140" x2="103" y2="158" stroke="rgba(248, 113, 113, 0.6)" strokeWidth="1.4" />
        <line x1="112" y1="140" x2="112" y2="158" stroke="rgba(248, 113, 113, 0.6)" strokeWidth="1.4" />

        {/* Chin Screws & Serial Bar */}
        <circle cx="70" cy="170" r="2" fill="rgba(248, 113, 113, 0.6)" />
        <circle cx="110" cy="170" r="2" fill="rgba(248, 113, 113, 0.6)" />
        <line x1="77" y1="170" x2="103" y2="170" stroke={accentColor} strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />

        {/* 7. Micro Tech HUD Labels */}
        <text
          x="22"
          y="200"
          fill="rgba(239, 68, 68, 0.7)"
          fontSize="6.5"
          fontFamily="monospace"
          fontWeight="bold"
          letterSpacing="0.8"
        >
          {tag}
        </text>
        <text
          x="125"
          y="200"
          fill="rgba(148, 163, 184, 0.6)"
          fontSize="6.5"
          fontFamily="monospace"
        >
          DEF_NODE
        </text>
      </svg>
    </div>
  );
};

export const CyberBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse Parallax listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normalizedY = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x: normalizedX, y: normalizedY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // HTML5 Canvas Floating Particles System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle Palette
    const colors = [
      'rgba(239, 68, 68, ', // Red neon
      'rgba(248, 113, 113, ', // Light red
      'rgba(56, 189, 248, ', // Cyber cyan
      'rgba(226, 232, 240, ', // Digital slate/white
    ];

    // Determine particle count based on screen size (desktop vs mobile)
    const isMobile = width < 768;
    const particleCount = isMobile ? 38 : 75;

    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const typeRand = Math.random();
      const type: 'dot' | 'cross' | 'ring' =
        typeRand > 0.35 ? 'dot' : typeRand > 0.15 ? 'cross' : 'ring';

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 1.8 + 0.8,
        baseAlpha: Math.random() * 0.45 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.03 + 0.015,
        angle: Math.random() * Math.PI * 2,
        angleSpeed: (Math.random() - 0.5) * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
      });
    }

    let lastTime = performance.now();

    const render = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.1);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      // Draw and update each floating particle
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Smooth wave drift (floating "idr udr" with organic curves)
        p.angle += p.angleSpeed;
        p.pulse += p.pulseSpeed;

        p.x += (p.vx + Math.cos(p.angle) * 0.35) * (delta * 60);
        p.y += (p.vy + Math.sin(p.angle) * 0.35) * (delta * 60);

        // Screen wrap
        if (p.x < -15) p.x = width + 15;
        if (p.x > width + 15) p.x = -15;
        if (p.y < -15) p.y = height + 15;
        if (p.y > height + 15) p.y = -15;

        // Twinkle Alpha
        const currentAlpha = Math.max(
          0.1,
          Math.min(0.85, p.baseAlpha + Math.sin(p.pulse) * 0.22)
        );

        ctx.fillStyle = `${p.color}${currentAlpha})`;
        ctx.strokeStyle = `${p.color}${currentAlpha})`;

        if (p.type === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          // Soft subtle halo for larger particles
          if (p.radius > 1.6) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `${p.color}${currentAlpha * 0.25})`;
            ctx.fill();
          }
        } else if (p.type === 'cross') {
          // Micro Cyber Tech Crosshair '+'
          const len = p.radius * 2.2;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x - len, p.y);
          ctx.lineTo(p.x + len, p.y);
          ctx.moveTo(p.x, p.y - len);
          ctx.lineTo(p.x, p.y + len);
          ctx.stroke();
        } else if (p.type === 'ring') {
          // Hollow glowing micro-ring
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Constellation Links: soft faint connections between nearby particles
      const maxDist = isMobile ? 65 : 85;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(239, 68, 68, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* 1. Continuous Floating Particles Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
      />

      {/* 2. Floating Cyber Skulls System */}
      {/* Skull A: Upper Right / Hero Background (Large Holographic Drift) */}
      <div
        className="absolute top-[8%] right-[3%] sm:right-[9%] opacity-30 transition-opacity duration-700"
        style={{
          transform: `translate3d(${mousePos.x * 14}px, ${mousePos.y * 14}px, 0)`,
        }}
      >
        <div className="animate-cyber-float-1">
          <CyberSkull
            size={180}
            accentColor="#ef4444"
            tag="WH_CORE//0x81"
            className="scale-85 sm:scale-100"
          />
        </div>
      </div>

      {/* Skull B: Middle Left / Courses Section (Medium Drift) */}
      <div
        className="absolute top-[35%] left-[2%] sm:left-[5%] opacity-25 transition-opacity duration-700"
        style={{
          transform: `translate3d(${-mousePos.x * 12}px, ${-mousePos.y * 12}px, 0)`,
        }}
      >
        <div className="animate-cyber-float-2">
          <CyberSkull
            size={135}
            accentColor="#ef4444"
            tag="DEF_NODE//0x42"
            className="scale-75 sm:scale-95"
          />
        </div>
      </div>

      {/* Skull C: Mobile & Desktop Middle Right (Cyan/Blue Hologram Accent) */}
      <div
        className="absolute top-[58%] right-[2%] sm:right-[6%] opacity-22 sm:opacity-28 transition-opacity duration-700"
        style={{
          transform: `translate3d(${mousePos.x * 10}px, ${mousePos.y * 10}px, 0)`,
        }}
      >
        <div className="animate-cyber-float-3">
          <CyberSkull
            size={120}
            accentColor="#38bdf8"
            tag="SCAN_LOG//0x7E"
            className="scale-70 sm:scale-90"
          />
        </div>
      </div>

      {/* Skull D: Lower Left / Bundle & Contact Area (Gentle Drift) */}
      <div
        className="absolute top-[80%] left-[4%] sm:left-[10%] opacity-22 transition-opacity duration-700"
        style={{
          transform: `translate3d(${-mousePos.x * 15}px, ${-mousePos.y * 15}px, 0)`,
        }}
      >
        <div className="animate-cyber-float-4">
          <CyberSkull
            size={145}
            accentColor="#ef4444"
            tag="VAULT//0xFF"
            className="scale-75 sm:scale-95"
          />
        </div>
      </div>
    </div>
  );
};
