import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Cursor3DEffect() {
  const glowRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow || !ring) return;

    const handleMove = (e) => {
      const { clientX, clientY } = e;
      const rotY = ((clientX / window.innerWidth) - 0.5) * 45;
      const rotX = ((clientY / window.innerHeight) - 0.5) * -45;

      gsap.to(glow, {
        x: clientX - 180,
        y: clientY - 180,
        duration: 0.55,
        ease: 'power3.out',
      });

      gsap.to(ring, {
        x: clientX - 20,
        y: clientY - 20,
        rotateX: rotX,
        rotateY: rotY,
        duration: 0.22,
        ease: 'power2.out',
      });
    };

    const handleDown = () => {
      gsap.to(ring, { scale: 0.72, duration: 0.12 });
    };

    const handleUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.2, ease: 'back.out(2)' });
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 hidden md:block overflow-hidden perspective-1200">
      {/* Ambient 3D Depth Light Spotlight */}
      <div
        ref={glowRef}
        className="w-[360px] h-[360px] rounded-full opacity-25 dark:opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.45) 0%, rgba(99,102,241,0.22) 45%, transparent 70%)',
        }}
      />
      {/* 3D Tilting Holographic Reticle Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border-2 border-cyan-400/80 shadow-[0_0_18px_rgba(34,211,238,0.65)] preserve-3d"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
    </div>
  );
}