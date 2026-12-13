import { useState, useRef } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

function LogoBadge({ src, alt, fallbackText, accent }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="translate-z-30 relative group flex items-center justify-center h-12 w-12 sm:h-14 sm:w-14 rounded-xl border border-cyan-500/35 bg-white/95 dark:bg-slate-900/95 shadow-lg shadow-cyan-500/15 overflow-hidden shrink-0 transition-transform duration-300 group-hover:scale-105">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1"
        />
      ) : (
        <div
          className={`h-full w-full flex flex-col items-center justify-center bg-gradient-to-br ${accent} text-white font-display font-bold text-xs tracking-wider`}
          title={`Drop ${src.replace('./', 'public/')} here`}
        >
          <span>{fallbackText}</span>
          <span className="text-[8px] font-normal opacity-80">LOGO</span>
        </div>
      )}
    </div>
  );
}

export default function Navbar3D({ isDark, setIsDark, navLinks }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [tilt, setTilt] = useState('rotateX(0deg) rotateY(0deg)');
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });
  const navRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = navRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 3;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;

    setTilt(`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
    setGlow({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.45,
    });
  };

  const handleMouseLeave = () => {
    setTilt('rotateX(0deg) rotateY(0deg)');
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <header className="sticky top-0 z-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2 perspective-1200">
      <div
        ref={navRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tilt }}
        className="preserve-3d relative w-full rounded-2xl border border-slate-200/90 dark:border-cyan-500/30 bg-white/90 dark:bg-[#071024]/90 backdrop-blur-2xl shadow-xl dark:shadow-[0_14px_45px_rgba(6,182,212,0.18)] transition-transform duration-200 ease-out overflow-hidden"
      >
        {/* Dynamic 3D Pointer Spotlight Glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: glow.opacity,
            background: `radial-gradient(420px circle at ${glow.x}% ${glow.y}%, rgba(34,211,238,0.24), transparent 65%)`,
          }}
        />

        {/* TIER 1: TOP INSTITUTIONAL & WEBPAGE TITLE BANNER WITH IEM & UEM LOGOS */}
        <div className="relative z-10 grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-5 px-4 sm:px-6 py-3 border-b border-slate-200/80 dark:border-cyan-500/20 preserve-3d">
          {/* LEFT: IEM LOGO */}
          <a href="#" aria-label="IEM Kolkata Home" className="preserve-3d">
            <LogoBadge
              src="./images/iem-logo.png"
              alt="IEM Kolkata Logo"
              fallbackText="IEM"
              accent="from-cyan-600 to-blue-700"
            />
          </a>

          {/* CENTER: WEBPAGE NAME + DEPT LINE */}
          <a href="#" className="text-center preserve-3d group">
            <h1 className="font-display text-sm sm:text-xl lg:text-2xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors leading-tight">
              Centre of Excellence on Industrial Automation
            </h1>
            <p className="mt-0.5 font-display text-[11px] sm:text-sm font-bold tracking-wider uppercase text-cyan-600 dark:text-cyan-400">
              Dept. of EE IEM-UEM KOLKATA
            </p>
          </a>

          {/* RIGHT: UEM LOGO */}
          <a href="#" aria-label="UEM Kolkata Home" className="preserve-3d">
            <LogoBadge
              src="./images/uem-logo.png"
              alt="UEM Kolkata Logo"
              fallbackText="UEM"
              accent="from-indigo-600 to-cyan-600"
            />
          </a>
        </div>

        {/* TIER 2: CLEAN 3D NAVIGATION BAR */}
        <div className="relative z-10 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 preserve-3d">
          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2 preserve-3d">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-1.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 hover:bg-cyan-500/10 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:hover:shadow-cyan-500/20"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Label */}
          <span className="lg:hidden text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Navigation
          </span>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-2.5 preserve-3d">
            <button
              onClick={() => setIsDark(!isDark)}
              aria-label="Toggle Dark and Light Mode"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-cyan-400 hover:border-cyan-500 hover:-translate-y-0.5 transition"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileNavOpen(!mobileNavOpen)}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              aria-label="Menu"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 px-5 py-4 space-y-2.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="block py-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-cyan-500"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}