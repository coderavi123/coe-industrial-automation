import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Gauge,
  Cpu,
  Monitor,
  GitBranch,
  Wrench,
  Lightbulb,
  GraduationCap,
  Award,
  Layers,
  Users,
  Mail,
  Phone,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import { coeData } from './data/coeData';
import ThreeScene from './components/ThreeScene';
import LabCard3D from './components/LabCard3D';
import Navbar3D from './components/Navbar3D';
import Cursor3DEffect from './components/Cursor3DEffect';

gsap.registerPlugin(ScrollTrigger);

const OBJECTIVE_ICONS = [Gauge, Cpu, Monitor, GitBranch, Wrench, Lightbulb, GraduationCap];

function ObjectiveCard3D({ objective, index }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const text =
    typeof objective === 'string'
      ? objective
      : objective?.description || objective?.title || '';
  const Icon = OBJECTIVE_ICONS[index % OBJECTIVE_ICONS.length];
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
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-10"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(320px circle at ${glare.x}% ${glare.y}%, rgba(34,211,238,0.35), transparent 65%)`,
          }}
        />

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

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [heroTilt, setHeroTilt] = useState('rotateX(0deg) rotateY(0deg)');

  const mainRef = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 45,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-item');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt(`rotateY(${x * 5}deg) rotateX(${y * -4}deg)`);
  };

  const handleHeroMouseLeave = () => {
    setHeroTilt('rotateX(0deg) rotateY(0deg)');
  };

  const navLinks = [
    { label: 'Objectives', href: '#objectives' },
    { label:  'Lab', href: '#lab-showcase' },
    { label: 'Activities', href: '#activities' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Team', href: '#team' },
  ];

  const stats = coeData?.stats || [];
  const objectives = coeData?.objectives || [];
  const labGallery = coeData?.labGallery || [];
  const activities = coeData?.activities || [];
  const achievements = coeData?.achievements || [];
  const facultyCoordinators = coeData?.facultyCoordinators || [];
  const members = coeData?.members || [];
  const featuredAchievement = coeData?.featuredAchievement || {};

  return (
    <div
      ref={mainRef}
      className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050914] dark:text-slate-100 transition-colors duration-300"
    >
      {/* GLOBAL 3D POINTER EFFECT */}
      <Cursor3DEffect />

      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyan-500/15 dark:bg-cyan-500/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[28rem] h-[28rem] rounded-full bg-indigo-500/10 dark:bg-indigo-600/20 blur-[140px]" />
      </div>

      {/* 2-TIER 3D ANIMATED HEADER & NAVBAR */}
      <Navbar3D
        isDark={isDark}
        setIsDark={setIsDark}
        navLinks={navLinks}
      />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative bg-tech-grid border-b border-slate-200/70 dark:border-slate-800/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
              className="lg:col-span-7 perspective-1200"
            >
              <div
                style={{ transform: heroTilt }}
                className="preserve-3d transition-transform duration-200 ease-out flex flex-col items-start text-left space-y-5"
              >
                {/* DEPARTMENT & INSTITUTION 3D HEADER BLOCK */}
                <div className="hero-stagger w-full max-w-2xl rounded-2xl border border-cyan-500/35 bg-gradient-to-r from-cyan-500/15 via-sky-500/10 to-indigo-500/15 backdrop-blur-md px-5 py-4 shadow-lg shadow-cyan-500/15">
                  <p className="font-display text-lg sm:text-2xl font-bold tracking-tight text-cyan-600 dark:text-cyan-300 text-3d-dept leading-snug">
                    Department of Electrical Engineering
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                    Institute of Engineering & Management
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 leading-snug">
                    (University of Engineering & Management), Kolkata, India
                  </p>
                </div>

                {/* 3D EXTRUDED MAIN TITLE */}
                <h2 className="hero-stagger text-3xl sm:text-5xl lg:text-[46px] xl:text-[54px] font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white text-3d-hero">
                  Centre of Excellence on{' '}
                  <span className="block bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 bg-clip-text text-transparent text-3d-gradient mt-1">
                    Industrial Automation
                  </span>
                </h2>

                {/* 3D STYLED DESCRIPTION BLOCK */}
                <div className="hero-stagger w-full max-w-2xl rounded-2xl border border-slate-200/80 dark:border-cyan-500/20 bg-white/70 dark:bg-slate-900/55 backdrop-blur-md p-5 shadow-lg dark:shadow-cyan-500/10">
                  <p className="text-sm sm:text-base lg:text-[17px] font-medium text-slate-700 dark:text-slate-200 leading-relaxed text-3d-body">
                    {coeData?.tagline}. Empowering students, diploma holders, graduates, and working
                    engineers at the{' '}
                    <strong className="text-slate-950 dark:text-cyan-300 font-bold">
                      {coeData?.institution}
                    </strong>
                    .
                  </p>
                </div>

                {/* 3D TACTILE CTA BUTTON */}
                <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#lab-showcase"
                    className="btn-3d inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold px-6 py-3.5"
                  >
                    Explore Lab Showcase
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Quick Stats Strip */}
                <div className="hero-stagger w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-1">
                  {stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/65 backdrop-blur-md p-3.5 shadow-md hover:-translate-y-1 transition"
                    >
                      <div className="font-display text-base sm:text-lg font-bold text-cyan-600 dark:text-cyan-400">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: INTERACTIVE 3D PLC RACK + LIVE SCADA HMI WORKSTATION */}
            <div className="lg:col-span-5 w-full">
              <div className="relative rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-cyan-500/10 via-slate-900/30 to-indigo-500/15 backdrop-blur-sm shadow-2xl dark:shadow-cyan-500/15 overflow-hidden">
                <ThreeScene isDark={isDark} />
                <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-slate-950/85 border border-emerald-400/40 px-3 py-1 text-[11px] font-mono font-semibold text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  LIVE PLC + SCADA 3D MODEL
                </div>
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-cyan-700 dark:text-cyan-300 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-cyan-500/25">
                  <span>PLC RACK • HMI • MODBUS</span>
                  <span>Drag to Rotate 360°</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OBJECTIVES SECTION */}
        <section id="objectives" className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white text-3d-hero">
              Objectives of the CoE
            </h2>
          </div>

          <div className="stagger-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, idx) => (
              <ObjectiveCard3D key={idx} objective={objective} index={idx} />
            ))}
          </div>
        </section>

        {/* 3D LAB IMAGE CARDS SECTION */}
        <section
          id="lab-showcase"
          className="reveal-section py-20 border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#070d1f]/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                <Layers className="w-4 h-4" /> Interactive 3D Hardware Showcase
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Automation Laboratory Infrastructure
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                Hover over each laboratory station card to explore our hands-on PLC, SCADA, and industrial control infrastructure in interactive 3D depth.
              </p>
            </div>

            <div className="stagger-grid grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {labGallery.map((item) => (
                <div key={item.id} className="stagger-item">
                  <LabCard3D item={item} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACTIVITIES SECTION */}
        <section id="activities" className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              <Sparkles className="w-4 h-4" /> Programs & Training
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Core Activities & Industry Outreach
            </h2>
          </div>

          <div className="stagger-grid grid md:grid-cols-2 gap-6">
            {activities.map((act, idx) => (
              <div
                key={idx}
                className="stagger-item rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-7 hover:border-cyan-500/50 transition"
              >
                <span className="inline-block rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-3 py-1 text-xs font-semibold mb-4">
                  {act.tag}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{act.title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {act.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section
          id="achievements"
          className="reveal-section py-20 border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#070d1f]/70"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                <Award className="w-4 h-4" /> Track Record & Impact
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Key Achievements
              </h2>
            </div>

            <div className="mb-10 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-[#0b1936] to-cyan-950 p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 border border-cyan-400/40 px-3.5 py-1 text-xs font-semibold text-cyan-300">
                  <Award className="w-3.5 h-3.5" />
                  {featuredAchievement.badge}
                </span>
                <h3 className="mt-4 text-2xl sm:text-3xl font-bold leading-snug">
                  {featuredAchievement.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {featuredAchievement.summary}
                </p>
              </div>
            </div>

            <div className="stagger-grid grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="stagger-item flex items-start gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-5"
                >
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FACULTY COORDINATORS & MEMBERS SECTION */}
        <section id="team" className="reveal-section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              <Users className="w-4 h-4" /> Leadership & People
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white text-3d-hero">
              Faculty Coordinators & Members
            </h2>
          </div>

          <h3 className="text-lg font-bold text-slate-800 dark:text-cyan-300 mb-5">
            Faculty Coordinators
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {facultyCoordinators.map((fac, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-cyan-500/25 bg-white dark:bg-slate-900/70 p-6 hover:border-cyan-500/60 transition shadow-lg"
              >
                {/* Big Photo of the Professor */}
                <div className="w-full h-64 rounded-xl overflow-hidden border border-cyan-500/25 bg-slate-900 mb-5 flex items-center justify-center relative">
                  <img
                    src={fac.photo || './images/debasis-chatterjee.jpg'}
                    alt={fac.name || 'Prof. Dr. Debasis Chatterjee'}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    style={{ display: 'none' }}
                    className="w-full h-full flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-slate-900 via-[#081529] to-cyan-950 text-cyan-200"
                  >
                    <span className="font-display text-2xl font-bold text-cyan-400">DC</span>
                    <span className="text-xs mt-1.5 text-slate-300">Drop professor photo at</span>
                    <code className="mt-1 px-2 py-0.5 rounded bg-black/50 text-[11px] text-cyan-300">
                      public/images/debasis-chatterjee.jpg
                    </code>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                  {fac.name || 'Prof. Dr. Debasis Chatterjee'}
                </h4>
                <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 mt-1">
                  {fac.role || 'Faculty Coordinator'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {fac.designation || 'Professor, Department of Electrical Engineering'}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span>{fac.email || 'Debasis.Chatterjee@iem.edu.in'}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span>{fac.phone || '9647645540'}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-lg font-bold text-slate-800 dark:text-cyan-300 mb-5">
            Student & Technical Members
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 shadow-md"
              >
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{member.name}</h4>
                <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 mt-1">
                  {member.role}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{member.details}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#040710] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {coeData?.name} • {coeData?.department}, IEM (UEM) Kolkata.
          </p>
        </div>
      </footer>
    </div>
  );
}