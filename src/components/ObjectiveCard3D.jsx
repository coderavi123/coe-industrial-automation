import { useState, useRef } from 'react';
import {
  Gauge,
  Cpu,
  Monitor,
  GitBranch,
  Wrench,
  Lightbulb,
  GraduationCap,
} from 'lucide-react';

const ICONS = [Gauge, Cpu, Monitor, GitBranch, Wrench, Lightbulb, GraduationCap];

export default function ObjectiveCard3D({ objective, index }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const text = typeof objective === 'string' ? objective : objective.description;
  const Icon = ICONS[index % ICONS.length];
  const isLastWide = index === 6;
  const numberLabel = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxTilt = isLastWide ? 5 : 10;

    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -maxTilt;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * maxTilt;

    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.32,
    });
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      className={`stagger-item perspective-1200 h-full ${
        isLastWide ? 'sm:col-span-2 lg:col-span-3' : ''
      }`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform }}
        className={`preserve-3d relative h-full rounded-2xl border transition-transform duration-200 ease-out overflow-hidden group ${
          isLastWide
            ? 'border-cyan-500/45 bg-gradient-to-r from-white via-cyan-50/70 to-indigo-50/70 dark:from-[#081329] dark:via-[#0b1c3a] dark:to-[#0f1735] shadow-xl dark:shadow-[0_18px_50px_rgba(6,182,212,0.16)]'
            : 'border-slate-200/90 dark:border-slate-800 hover:border-cyan-500/55 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl shadow-md hover:shadow-xl dark:hover:shadow-[0_18px_45px_rgba(6,182,212,0.14)]'
        }`}
      >
        {/* Dynamic 3D Pointer Spotlight */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-10"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(34,211,238,0.35), transparent 65%)`,
          }}
        />

        {/* Top Accent Neon Edge */}
        <div className="h-1 w-full bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 opacity-70 group-hover:opacity-100 transition-opacity" />

        <div
          className={`relative z-20 p-6 sm:p-7 preserve-3d ${
            isLastWide ? 'flex flex-col sm:flex-row sm:items-center gap-5' : 'flex flex-col h-full'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-4 ${
              isLastWide ? 'sm:flex-col sm:items-start shrink-0' : 'mb-5'
            }`}
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/35 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <Icon className="w-5 h-5" />
            </div>
            <span className="font-display text-3xl font-bold text-cyan-600/35 dark:text-cyan-400/35 group-hover:text-cyan-500 transition-colors select-none">
              {numberLabel}
            </span>
          </div>

          <p className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}