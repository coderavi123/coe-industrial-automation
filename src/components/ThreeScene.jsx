import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function ThreeScene({ isDark }) {
  const mountRef = useRef(null);
  const themeRefs = useRef({});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0.5, 2.0, 8.4);
    camera.lookAt(0, -0.1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 360-degree Interactive Drag Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 5.5;
    controls.maxDistance = 11.5;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.55;

    // Master Industrial Automation Rig Group
    const rig = new THREE.Group();
    rig.position.set(-0.15, -0.15, 0);
    scene.add(rig);

    // Metallic Base Platform with Glowing Cyan Frame
    const basePlateGeo = new THREE.BoxGeometry(5.6, 0.14, 3.1);
    const basePlateMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x16223d : 0x1e293b,
      metalness: 0.7,
      roughness: 0.3,
    });
    const basePlate = new THREE.Mesh(basePlateGeo, basePlateMat);
    basePlate.position.set(0.1, -1.32, 0);
    rig.add(basePlate);

    const baseEdgeGeo = new THREE.EdgesGeometry(basePlateGeo);
    const baseEdgeMat = new THREE.LineBasicMaterial({ color: 0x22d3ee });
    basePlate.add(new THREE.LineSegments(baseEdgeGeo, baseEdgeMat));

    // 1. METALLIC DIN MOUNTING RAIL
    const dinRailMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.2,
    });
    const dinRail = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.3, 0.14), dinRailMat);
    dinRail.position.set(-0.9, -0.35, -0.68);
    rig.add(dinRail);

    // 2. MODULAR INDUSTRIAL PLC RACK (PSU + CPU + DI + DO + MODBUS)
    const plcModules = [
      { width: 0.54, color: 0x334155, accent: 0x10b981, leds: 2 },
      { width: 0.76, color: 0x1e293b, accent: 0x06b6d4, leds: 4, isCpu: true },
      { width: 0.52, color: 0x334155, accent: 0x38bdf8, leds: 6 },
      { width: 0.52, color: 0x334155, accent: 0xf59e0b, leds: 6 },
      { width: 0.54, color: 0x1e3a8a, accent: 0x818cf8, leds: 3 },
    ];

    const ledMeshes = [];
    let currentX = -2.35;

    plcModules.forEach((mod, modIndex) => {
      const modGroup = new THREE.Group();
      const centerX = currentX + mod.width / 2;
      modGroup.position.set(centerX, -0.35, -0.1);

      const bodyGeo = new THREE.BoxGeometry(mod.width - 0.04, 1.55, 0.98);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: mod.color,
        metalness: 0.55,
        roughness: 0.3,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      modGroup.add(body);

      // Crisp Edge Highlight
      body.add(
        new THREE.LineSegments(
          new THREE.EdgesGeometry(bodyGeo),
          new THREE.LineBasicMaterial({ color: 0x475569 })
        )
      );

      // Top Glowing Accent Strip
      const accentBar = new THREE.Mesh(
        new THREE.BoxGeometry(mod.width - 0.08, 0.08, 1.0),
        new THREE.MeshStandardMaterial({
          color: mod.accent,
          emissive: mod.accent,
          emissiveIntensity: 1.0,
        })
      );
      accentBar.position.set(0, 0.7, 0);
      modGroup.add(accentBar);

      // Front Terminal Block
      const termBlock = new THREE.Mesh(
        new THREE.BoxGeometry(mod.width - 0.14, 0.42, 0.08),
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.4 })
      );
      termBlock.position.set(0, -0.42, 0.5);
      modGroup.add(termBlock);

      // Animated Status LEDs
      for (let i = 0; i < mod.leds; i++) {
        const ledMat = new THREE.MeshStandardMaterial({
          color: mod.accent,
          emissive: mod.accent,
          emissiveIntensity: 1.6,
        });
        const led = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.05), ledMat);
        const col = i % 2;
        const row = Math.floor(i / 2);
        led.position.set(-0.08 + col * 0.16, 0.44 - row * 0.11, 0.5);
        modGroup.add(led);
        ledMeshes.push({
          mat: ledMat,
          phase: modIndex * 1.4 + i * 0.75,
          alwaysOn: modIndex === 0 && i === 0,
        });
      }

      // Mini LCD on CPU Module
      if (mod.isCpu) {
        const miniLcd = new THREE.Mesh(
          new THREE.PlaneGeometry(0.48, 0.24),
          new THREE.MeshBasicMaterial({ color: 0x22d3ee })
        );
        miniLcd.position.set(0, 0.02, 0.5);
        modGroup.add(miniLcd);
      }

      rig.add(modGroup);
      currentX += mod.width;
    });

    // 3. LIVE ANIMATED SCADA HMI TOUCHSCREEN MONITOR
    const scadaCanvas = document.createElement('canvas');
    scadaCanvas.width = 512;
    scadaCanvas.height = 320;
    const sCtx = scadaCanvas.getContext('2d');
    const scadaTexture = new THREE.CanvasTexture(scadaCanvas);

    const drawScadaScreen = (t) => {
      sCtx.fillStyle = '#030b17';
      sCtx.fillRect(0, 0, 512, 320);

      sCtx.strokeStyle = 'rgba(6, 182, 212, 0.16)';
      sCtx.lineWidth = 1;
      for (let x = 0; x < 512; x += 32) {
        sCtx.beginPath();
        sCtx.moveTo(x, 0);
        sCtx.lineTo(x, 320);
        sCtx.stroke();
      }
      for (let y = 0; y < 320; y += 32) {
        sCtx.beginPath();
        sCtx.moveTo(0, y);
        sCtx.lineTo(512, y);
        sCtx.stroke();
      }

      // Top Status Bar
      sCtx.fillStyle = '#082f49';
      sCtx.fillRect(0, 0, 512, 42);
      sCtx.fillStyle = '#38bdf8';
      sCtx.font = 'bold 17px monospace';
      sCtx.fillText('SCADA HMI • IEM-EE CoE', 16, 27);

      // Blinking RUN LED
      sCtx.fillStyle = Math.sin(t * 5) > -0.3 ? '#10b981' : '#064e3b';
      sCtx.beginPath();
      sCtx.arc(392, 21, 7, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.fillStyle = '#a7f3d0';
      sCtx.font = 'bold 14px monospace';
      sCtx.fillText('PLC: RUN', 408, 26);

      // Waveform
      sCtx.strokeStyle = '#22d3ee';
      sCtx.lineWidth = 3;
      sCtx.beginPath();
      for (let x = 18; x < 310; x += 4) {
        const y = 115 + Math.sin(x * 0.055 + t * 4.2) * 28 + Math.cos(x * 0.12 - t * 2) * 8;
        if (x === 18) sCtx.moveTo(x, y);
        else sCtx.lineTo(x, y);
      }
      sCtx.stroke();

      sCtx.fillStyle = '#94a3b8';
      sCtx.font = '13px monospace';
      sCtx.fillText('VFD MOTOR FREQUENCY: 50.0 Hz', 18, 66);

      // Gauges
      const metrics = [
        { label: 'RPM', val: 0.72 + Math.sin(t * 1.8) * 0.08, color: '#22d3ee' },
        { label: 'AMP', val: 0.58 + Math.cos(t * 2.2) * 0.1, color: '#818cf8' },
        { label: 'BUS', val: 0.84 + Math.sin(t * 3.1) * 0.05, color: '#10b981' },
      ];
      metrics.forEach((m, idx) => {
        const bx = 340 + idx * 54;
        sCtx.fillStyle = '#1e293b';
        sCtx.fillRect(bx, 68, 30, 110);
        const h = Math.max(12, Math.min(106, m.val * 106));
        sCtx.fillStyle = m.color;
        sCtx.fillRect(bx, 178 - h, 30, h);
        sCtx.fillStyle = '#e2e8f0';
        sCtx.font = 'bold 12px monospace';
        sCtx.fillText(m.label, bx + 2, 198);
      });

      // Ladder Logic Rung
      const coilActive = Math.sin(t * 2.4) > 0;
      sCtx.strokeStyle = coilActive ? '#34d399' : '#38bdf8';
      sCtx.lineWidth = 2.5;
      sCtx.beginPath();
      sCtx.moveTo(22, 255);
      sCtx.lineTo(486, 255);
      sCtx.stroke();

      sCtx.fillStyle = '#030b17';
      sCtx.fillRect(90, 238, 72, 34);
      sCtx.fillRect(220, 238, 72, 34);
      sCtx.fillRect(380, 238, 76, 34);

      sCtx.fillStyle = '#38bdf8';
      sCtx.font = 'bold 15px monospace';
      sCtx.fillText('[ I0.0 ]', 94, 260);
      sCtx.fillText('[ I0.1 ]', 224, 260);
      sCtx.fillStyle = coilActive ? '#10b981' : '#f59e0b';
      sCtx.fillText('( Q0.0 )', 384, 260);

      sCtx.fillStyle = '#64748b';
      sCtx.font = '12px monospace';
      sCtx.fillText('LADDER RUNG 01 • INDUSTRY 4.0 TELEMETRY LINK ACTIVE', 22, 300);

      scadaTexture.needsUpdate = true;
    };

    const hmiGroup = new THREE.Group();
    hmiGroup.position.set(1.6, 0.35, 0.3);
    hmiGroup.rotation.y = -0.28;

    const hmiBezelGeo = new THREE.BoxGeometry(2.25, 1.5, 0.16);
    const hmiBezel = new THREE.Mesh(
      hmiBezelGeo,
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.25 })
    );
    hmiBezel.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(hmiBezelGeo),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      )
    );
    hmiGroup.add(hmiBezel);

    const hmiScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.04, 1.28),
      new THREE.MeshBasicMaterial({ map: scadaTexture })
    );
    hmiScreen.position.z = 0.09;
    hmiGroup.add(hmiScreen);

    const hmiStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, 1.15, 16),
      dinRailMat
    );
    hmiStand.position.set(0, -1.1, -0.04);
    hmiGroup.add(hmiStand);

    rig.add(hmiGroup);

    // 4. PROFINET / MODBUS DATA BUS CABLE & FLOWING PACKETS
    const busCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, -1.05, 0.38),
      new THREE.Vector3(0.35, -1.18, 0.85),
      new THREE.Vector3(1.18, -1.12, 0.72),
      new THREE.Vector3(1.5, -0.4, 0.38),
    ]);
    const busTube = new THREE.Mesh(
      new THREE.TubeGeometry(busCurve, 40, 0.038, 10, false),
      new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 0.7,
      })
    );
    rig.add(busTube);

    const packets = [];
    const packetGeo = new THREE.SphereGeometry(0.075, 12, 12);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    for (let i = 0; i < 4; i++) {
      const p = new THREE.Mesh(packetGeo, packetMat);
      rig.add(p);
      packets.push({ mesh: p, offset: i * 0.25 });
    }

    // 5. FLOATING INDUSTRIAL TELEMETRY PARTICLES
    const pCount = 85;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      color: isDark ? 0x38bdf8 : 0x0284c7,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    themeRefs.current = { basePlateMat, particlesMat };

    // Balanced 360° Bright Studio Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1.9));
    scene.add(new THREE.HemisphereLight(0x38bdf8, 0x1e293b, 1.3));

    const frontLight = new THREE.DirectionalLight(0xffffff, 2.2);
    frontLight.position.set(3, 5, 8);
    scene.add(frontLight);

    const backLight = new THREE.DirectionalLight(0x38bdf8, 1.6);
    backLight.position.set(-4, 4, -7);
    scene.add(backLight);

    const accentLight = new THREE.PointLight(0x22d3ee, 2.5, 22);
    accentLight.position.set(0, 2, 5);
    scene.add(accentLight);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    let frameId;
    let frameCount = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      frameCount++;

      rig.position.y = -0.15 + Math.sin(t * 1.4) * 0.08;

      ledMeshes.forEach((item) => {
        if (item.alwaysOn) {
          item.mat.emissiveIntensity = 1.8;
        } else {
          const pulse = Math.sin(t * 4.5 + item.phase);
          item.mat.emissiveIntensity = pulse > 0.15 ? 1.9 : 0.2;
        }
      });

      packets.forEach((p) => {
        const u = (t * 0.35 + p.offset) % 1;
        p.mesh.position.copy(busCurve.getPointAt(u));
      });

      if (frameCount % 2 === 0) {
        drawScadaScreen(t);
      }

      particles.rotation.y = t * 0.04;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      scadaTexture.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const r = themeRefs.current;
    if (!r.basePlateMat) return;
    r.basePlateMat.color.setHex(isDark ? 0x16223d : 0x1e293b);
    r.particlesMat.color.setHex(isDark ? 0x38bdf8 : 0x0284c7);
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      className="w-full h-[420px] sm:h-[460px] lg:h-[500px] cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D PLC and SCADA Industrial Automation Workstation"
    />
  );
}