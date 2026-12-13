import { useState, useRef } from 'react';
import { Cpu, UploadCloud } from 'lucide-react';

export default function LabCard3D({ item }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`);
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35,
    });
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="perspective-1200">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform }}
        className="preserve-3d relative rounded-2xl border border-slate-200/80 dark:border-cyan-500/20 bg-white/90 dark:bg-slate-900/75 backdrop-blur-xl shadow-xl dark:shadow-[0_20px_50px_rgba(6,182,212,0.12)] transition-transform duration-200 ease-out overflow-visible group"
      >
        {/* Dynamic Specular Light Glare */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(56,189,248,0.45), transparent 60%)`,
          }}
        />

        {/* Image Container */}
        <div className="relative h-60 w-full overflow-hidden rounded-t-2xl bg-slate-900">
          {!imgError ? (
            <img
              src={item.image}
              alt={item.title}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-[#081529] to-cyan-950 text-cyan-200">
              <UploadCloud className="w-10 h-10 mb-3 text-cyan-400 animate-pulse" />
              <p className="text-sm font-semibold text-white">Drop Your Lab Photo Here</p>
              <code className="mt-2 px-2.5 py-1 rounded bg-black/50 border border-cyan-500/30 text-xs text-cyan-300">
                public/{item.image.replace('./', '')}
              </code>
            </div>
          )}

          {/* Floating 3D Badge */}
          <div className="translate-z-40 absolute top-4 left-4 z-30 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-400/40 px-3 py-1 text-xs font-semibold text-cyan-300 shadow-lg">
            <Cpu className="w-3.5 h-3.5" />
            {item.tag}
          </div>
        </div>

        {/* Floating 3D Text Content */}
        <div className="p-6 preserve-3d">
          <h3 className="translate-z-40 text-xl font-bold text-slate-900 dark:text-white">
            {item.title}
          </h3>
          <p className="translate-z-20 mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {item.subtitle}
          </p>
          <div className="translate-z-20 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-medium text-cyan-700 dark:text-cyan-400">
            <span>{item.specs}</span>
            <span className="uppercase tracking-wider opacity-75">3D View</span>
          </div>
        </div>
      </div>
    </div>
  );
}