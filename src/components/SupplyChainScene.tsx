import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SupplyChainSceneProps {
  theme: 'dark' | 'light';
}

/**
 * Restrained, theme-aware 3D Isometric Supply Chain Network.
 * Subtle enough to never compete with copy, while adding unmistakable
 * Supply Chain & Data Analytics depth in both dark and light modes.
 */
export function SupplyChainScene({ theme }: SupplyChainSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLight = theme === 'light';

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(isLight ? 0xfaf9f6 : 0x0e1116, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 5.4, 13.0);
    camera.lookAt(0, -0.8, 0);

    const root = new THREE.Group();
    root.position.set(0, -2.1, -2.5);
    scene.add(root);

    // 1. Subtle isometric grid plane
    const grid = new THREE.GridHelper(
      34,
      34,
      isLight ? 0x94a3b8 : 0x1e3a52,
      isLight ? 0xd6d3cd : 0x16202c
    );
    grid.material.transparent = true;
    (grid.material as THREE.Material).opacity = isLight ? 0.34 : 0.36;
    root.add(grid);

    // 2. Distribution nodes & vertical telemetry stems
    const cPrimary = isLight ? 0x0284c7 : 0x38bdf8;
    const cSecondary = isLight ? 0x059669 : 0x10b981;
    const cWarm = isLight ? 0xd97706 : 0xf59e0b;

    const hubCoords: [number, number, number, number][] = [
      [-6.8, 0, -2.5, cPrimary],
      [-3.4, 0, 1.4, cSecondary],
      [-1.0, 0, -3.6, cPrimary],
      [1.8, 0, 0.6, cWarm],
      [4.4, 0, -2.8, cSecondary],
      [7.0, 0, 1.3, cPrimary],
      [0.2, 0, 3.3, cPrimary],
      [-4.9, 0, 3.8, cWarm],
      [3.6, 0, 3.5, cSecondary],
    ];

    const nodePositions: THREE.Vector3[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.095, 12, 12);
    const barGeo = new THREE.CylinderGeometry(0.015, 0.015, 1, 8);

    hubCoords.forEach(([x, y, z, color], idx) => {
      const h = 0.5 + (idx % 4) * 0.34;
      const top = new THREE.Vector3(x, y + h, z);
      nodePositions.push(top);

      const mesh = new THREE.Mesh(
        nodeGeo,
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: isLight ? 0.68 : 0.78 })
      );
      mesh.position.copy(top);
      root.add(mesh);

      const stem = new THREE.Mesh(
        barGeo,
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: isLight ? 0.24 : 0.25 })
      );
      stem.scale.y = h;
      stem.position.set(x, h / 2, z);
      root.add(stem);

      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.2, 0.24, 24),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: isLight ? 0.26 : 0.28,
          side: THREE.DoubleSide,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.02, z);
      root.add(ring);
    });

    // 3. Curved logistics route arcs & slow signal packets
    interface FlowPacket {
      curve: THREE.QuadraticBezierCurve3;
      mesh: THREE.Mesh;
      speed: number;
      offset: number;
    }
    const packets: FlowPacket[] = [];
    const packetGeo = new THREE.SphereGeometry(0.048, 8, 8);

    const routes: [number, number, number][] = [
      [0, 1, cPrimary],
      [1, 3, cSecondary],
      [3, 4, cWarm],
      [4, 5, cSecondary],
      [0, 2, cPrimary],
      [2, 4, cPrimary],
      [1, 6, cSecondary],
      [6, 3, cPrimary],
      [7, 1, cWarm],
      [6, 8, cSecondary],
      [8, 5, cPrimary],
    ];

    routes.forEach(([aIdx, bIdx, color], idx) => {
      const a = nodePositions[aIdx];
      const b = nodePositions[bIdx];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      mid.y += 1.35 + (idx % 3) * 0.42;

      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const pts = curve.getPoints(32);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: isLight ? 0.26 : 0.24 })
      );
      root.add(line);

      const pMesh = new THREE.Mesh(
        packetGeo,
        new THREE.MeshBasicMaterial({ color: isLight ? cPrimary : 0xe0f2fe })
      );
      root.add(pMesh);
      packets.push({
        curve,
        mesh: pMesh,
        speed: 0.12 + (idx % 4) * 0.03,
        offset: (idx * 0.17) % 1,
      });
    });

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      const t = clock.getElapsedTime();
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.03;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.03;

      if (!prefersReducedMotion) {
        root.rotation.y = Math.sin(t * 0.06) * 0.07 + currentMouse.x * 0.06;
        camera.position.y = 5.4 - currentMouse.y * 0.35;
        camera.lookAt(0, -0.8, 0);

        packets.forEach((p) => {
          const u = (t * p.speed + p.offset) % 1;
          p.mesh.position.copy(p.curve.getPoint(u));
        });
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return <div ref={containerRef} className="bg-scene-canvas" aria-hidden="true" />;
}
