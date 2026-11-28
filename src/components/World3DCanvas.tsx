import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { getMousePos } from '@/hooks/useMousePosition';
import { prefersReducedMotion } from '@/lib/gsap';

interface World3DCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  impulseRef: React.MutableRefObject<number>;
}

interface DataPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

/* Palette — mirrors the CSS design tokens (see index.css :root). */
const C = {
  bg: 0x0b0c10,
  champagne: 0xff9f0a, // macOS orange (warm accents)
  champagneSoft: 0xffd2a1, // warm key light / packets
  ice: 0x64d2ff, // macOS teal (cool rim)
  purple: 0xbf5af2, // macOS purple
  graphite: 0x1c1f26,
  white: 0xf2f3f5,
};

/** Rough device capability check — drives the quality tier. */
function detectTier(): 'high' | 'low' {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  return coarse || small || cores <= 4 ? 'low' : 'high';
}

/**
 * Site-wide art-directed 3D environment. One continuous scroll-linked camera journey:
 *  - Hero: a polished metal knot lit by a warm key + cool rim light, with a quiet orbit
 *    of matte satellites, faint data beams and a soft wave floor.
 *  - About → Projects: a corridor of thin portal frames and slow-drifting solids.
 *  - Education → Contact: a calm orbital "sanctuary" at the end of the corridor.
 * Quality is tiered for mobile / low-power devices, rendering pauses when the tab is hidden,
 * and a CSS gradient fallback is shown when WebGL is unavailable.
 */
export function World3DCanvas({ scrollProgressRef, impulseRef }: World3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const tier = detectTier();
    const low = tier === 'low';

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !low,
        alpha: false,
        powerPreference: low ? 'low-power' : 'high-performance',
      });
    } catch {
      // Defer the state update out of the effect body.
      queueMicrotask(() => setWebglFailed(true));
      return;
    }

    const reducedMotion = prefersReducedMotion();
    let width = window.innerWidth;
    let height = window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, low ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(C.bg, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.opacity = '0';
    renderer.domElement.style.transition = 'opacity 1.2s cubic-bezier(0.22,1,0.36,1)';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(C.bg, low ? 0.04 : 0.034);

    // Soft studio reflections for the metal materials (generated once, cheap).
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 140);
    camera.position.set(0, 0.6, 8.6);

    // ---------------------------------------------------------------- Lighting
    scene.add(new THREE.HemisphereLight(0xdfe6f0, 0x0b0c10, 0.35));
    const keyLight = new THREE.DirectionalLight(C.champagneSoft, 2.4);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(C.ice, 26, 30, 1.6);
    rimLight.position.set(-5, 1.5, -2);
    scene.add(rimLight);
    const fillLight = new THREE.PointLight(C.purple, 14, 26, 1.8);
    fillLight.position.set(0, -3, 4);
    scene.add(fillLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const disposables: { dispose: () => void }[] = [envTex];
    const track = <T extends { dispose: () => void }>(o: T) => {
      disposables.push(o);
      return o;
    };

    // ---------------------------------------------------------------- Wave floor
    const segX = low ? 28 : 44;
    const segZ = low ? 40 : 64;
    const terrainGeo = track(new THREE.PlaneGeometry(46, 90, segX, segZ));
    terrainGeo.rotateX(-Math.PI / 2);
    const terrainPos = terrainGeo.attributes.position as THREE.BufferAttribute;
    const terrainBaseY = new Float32Array(terrainPos.count);
    for (let i = 0; i < terrainPos.count; i++) terrainBaseY[i] = terrainPos.getY(i);
    const terrainMat = track(
      new THREE.MeshBasicMaterial({ color: C.ice, wireframe: true, transparent: true, opacity: 0.075 })
    );
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(0, -3.2, -30);
    worldGroup.add(terrainMesh);

    // ---------------------------------------------------------------- Hero core
    const coreGroup = new THREE.Group();
    worldGroup.add(coreGroup);

    // Art direction: on wide screens the sculpture sits right of the headline;
    // on portrait screens it floats in the upper half above the bottom-anchored text.
    const coreBase = new THREE.Vector3();
    let coreBaseScale = 1;
    const placeCore = () => {
      const aspect = width / height;
      if (aspect > 1.25) {
        coreBase.set(2.7, 0.2, -0.6);
        coreBaseScale = 1;
      } else {
        coreBase.set(0.7, 3.5, -3.6);
        coreBaseScale = 0.6;
      }
      coreGroup.position.copy(coreBase);
      coreGroup.scale.setScalar(coreBaseScale);
    };
    placeCore();

    const knotGeo = track(new THREE.TorusKnotGeometry(0.85, 0.24, low ? 160 : 260, low ? 20 : 32, 2, 3));
    const knotMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x2a2d35,
        metalness: 1,
        roughness: 0.22,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        envMapIntensity: 1.15,
        emissive: C.champagne,
        emissiveIntensity: 0,
      })
    );
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // A single, delicate geodesic cage
    const cageGeo = track(new THREE.IcosahedronGeometry(2.1, 1));
    const cageWire = track(new THREE.WireframeGeometry(cageGeo));
    const cageMat = track(new THREE.LineBasicMaterial({ color: C.champagne, transparent: true, opacity: 0.14 }));
    const cage = new THREE.LineSegments(cageWire, cageMat);
    coreGroup.add(cage);

    // Two hairline orbit rings
    const ringSpecs = [
      { r: 2.9, color: C.champagne, opacity: 0.32, rx: 1.15, ry: 0.2 },
      { r: 3.6, color: C.purple, opacity: 0.3, rx: -0.55, ry: 0.6 },
    ];
    const rings = ringSpecs.map((s) => {
      const geo = track(new THREE.TorusGeometry(s.r, 0.006, 6, 220));
      const mat = track(new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: s.opacity }));
      const m = new THREE.Mesh(geo, mat);
      m.rotation.set(s.rx, s.ry, 0);
      coreGroup.add(m);
      return m;
    });

    // Orbiting matte satellites
    const satGeos = [
      track(new THREE.BoxGeometry(0.22, 0.22, 0.22)),
      track(new THREE.OctahedronGeometry(0.17, 0)),
      track(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 18)),
      track(new THREE.IcosahedronGeometry(0.15, 0)),
    ];
    const satMat = track(
      new THREE.MeshStandardMaterial({ color: 0x3a3e48, metalness: 0.9, roughness: 0.32, envMapIntensity: 0.9 })
    );
    const satAccentMat = track(
      new THREE.MeshStandardMaterial({
        color: C.champagne,
        metalness: 1,
        roughness: 0.25,
        emissive: C.champagne,
        emissiveIntensity: 0.08,
      })
    );

    const satelliteCount = low ? 6 : 8;
    const satellites = Array.from({ length: satelliteCount }, (_, i) => {
      const mesh = new THREE.Mesh(satGeos[i % satGeos.length], i % 4 === 0 ? satAccentMat : satMat);
      coreGroup.add(mesh);
      return {
        mesh,
        orbitR: 2.75 + (i % 3) * 0.55,
        speed: (i % 2 === 0 ? 1 : -1) * (0.16 + (i % 4) * 0.035),
        phase: (i / satelliteCount) * Math.PI * 2,
        yAmp: 0.5 + (i % 3) * 0.35,
      };
    });

    // Faint beams core ↔ satellites + streaming packets
    const beamPairs: [number, number][] = [];
    for (let i = 0; i < satelliteCount; i++) {
      beamPairs.push([0, i + 1]);
      if (i % 2 === 0) beamPairs.push([i + 1, ((i + 1) % satelliteCount) + 1]);
    }
    const beamGeo = track(new THREE.BufferGeometry());
    beamGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(beamPairs.length * 6), 3));
    const beamMat = track(
      new THREE.LineBasicMaterial({
        color: C.ice,
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreGroup.add(new THREE.LineSegments(beamGeo, beamMat));

    const packetCount = low ? 14 : 24;
    const packets: DataPacket[] = Array.from({ length: packetCount }, (_, idx) => {
      const pair = beamPairs[idx % beamPairs.length];
      return {
        fromIdx: idx % 2 === 0 ? pair[0] : pair[1],
        toIdx: idx % 2 === 0 ? pair[1] : pair[0],
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.006,
      };
    });
    const packetGeo = track(new THREE.BufferGeometry());
    packetGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(packetCount * 3), 3));
    const packetMat = track(
      new THREE.PointsMaterial({
        color: C.champagneSoft,
        size: 0.06,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreGroup.add(new THREE.Points(packetGeo, packetMat));

    // ---------------------------------------------------------------- Corridor
    const portalCount = low ? 8 : 12;
    const portalGeo = track(new THREE.BoxGeometry(9, 5.4, 0.04));
    const portalEdges = track(new THREE.EdgesGeometry(portalGeo));
    const portalMats = [
      track(new THREE.LineBasicMaterial({ color: C.champagne, transparent: true, opacity: 0.2 })),
      track(new THREE.LineBasicMaterial({ color: C.purple, transparent: true, opacity: 0.2 })),
      track(new THREE.LineBasicMaterial({ color: C.ice, transparent: true, opacity: 0.18 })),
    ];
    const portals = Array.from({ length: portalCount }, (_, i) => {
      const p = new THREE.LineSegments(portalEdges, portalMats[i % 3]);
      p.position.set(Math.sin(i * 0.7) * 0.8, Math.cos(i * 0.5) * 0.35, -13 - i * (52 / portalCount));
      const baseRotZ = i * 0.09;
      p.rotation.z = baseRotZ;
      worldGroup.add(p);
      return { mesh: p, baseRotZ };
    });

    const corridorCount = low ? 8 : 14;
    const corridorMeshes = Array.from({ length: corridorCount }, (_, i) => {
      const m = new THREE.Mesh(satGeos[i % satGeos.length], i % 5 === 0 ? satAccentMat : satMat);
      const side = i % 2 === 0 ? -1 : 1;
      const baseX = side * (4.4 + (i % 3) * 1.3);
      const baseY = ((i % 5) - 2) * 1.0;
      m.position.set(baseX, baseY, -16 - i * (52 / corridorCount));
      m.scale.setScalar(2 + (i % 3) * 0.6);
      worldGroup.add(m);
      return { mesh: m, speed: 0.12 + (i % 4) * 0.05, baseY };
    });

    // ---------------------------------------------------------------- Sanctuary
    const sanctuary = new THREE.Group();
    sanctuary.position.set(0, 0.2, -74);
    worldGroup.add(sanctuary);
    const sancGeo = track(new THREE.IcosahedronGeometry(3.6, 1));
    const sancWire = track(new THREE.WireframeGeometry(sancGeo));
    const sancMat = track(new THREE.LineBasicMaterial({ color: C.champagne, transparent: true, opacity: 0.16 }));
    const sancMesh = new THREE.LineSegments(sancWire, sancMat);
    sanctuary.add(sancMesh);
    const sancRingGeo = track(new THREE.TorusGeometry(4.8, 0.008, 6, 200));
    const sancRingMat = track(new THREE.MeshBasicMaterial({ color: C.purple, transparent: true, opacity: 0.32 }));
    const sancRing = new THREE.Mesh(sancRingGeo, sancRingMat);
    sancRing.rotation.x = Math.PI * 0.38;
    sanctuary.add(sancRing);

    // ---------------------------------------------------------------- Dust field
    const starCount = low ? 220 : 480;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const dustPalette = [new THREE.Color(C.white), new THREE.Color(C.ice), new THREE.Color(C.purple)];
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 30;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      starPos[i * 3 + 2] = 10 - Math.random() * 95;
      // Mostly neutral white, a touch of tint
      const c = dustPalette[i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0];
      starCol.set([c.r, c.g, c.b], i * 3);
    }
    const starsGeo = track(new THREE.BufferGeometry());
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starsGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starsMat = track(
      new THREE.PointsMaterial({
        size: 0.035,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })
    );
    worldGroup.add(new THREE.Points(starsGeo, starsMat));

    // ---------------------------------------------------------------- Loop
    let rafId = 0;
    let running = true;
    let time = 0;
    let smoothCamX = 0;
    let smoothCamY = 0.6;
    let smoothScroll = 0;
    let firstFrame = true;
    const nodeCoords = Array.from({ length: satelliteCount + 1 }, () => new THREE.Vector3());

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      placeCore();
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      if (!running) return;

      const targetScroll = Math.min(1, Math.max(0, scrollProgressRef.current));
      smoothScroll += (targetScroll - smoothScroll) * 0.07;
      const mouse = getMousePos();

      let impulse = 0;
      if (impulseRef.current > 0.001) {
        impulse = impulseRef.current;
        impulseRef.current *= 0.95;
      } else {
        impulseRef.current = 0;
      }

      if (!reducedMotion) {
        time += 0.008 + impulse * 0.02;

        // Wave floor (skip every other frame on low tier)
        if (!low || Math.round(time * 1000) % 2 === 0) {
          for (let i = 0; i < terrainPos.count; i++) {
            const x = terrainPos.getX(i);
            const z = terrainPos.getZ(i);
            terrainPos.setY(i, terrainBaseY[i] + Math.sin(x * 0.28 + time) * 0.38 + Math.cos(z * 0.24 - time * 0.85) * 0.38);
          }
          terrainPos.needsUpdate = true;
        }

        const s = 1 + impulse * 0.12;
        knotMesh.scale.setScalar(s);
        knotMesh.rotation.x = time * 0.32;
        knotMesh.rotation.y = time * 0.46;
        knotMat.emissiveIntensity = impulse * 0.35;

        cage.rotation.y = time * 0.12;
        cage.rotation.x = time * 0.06;
        rings[0].rotation.z = time * 0.18;
        rings[1].rotation.z = -time * 0.14;

        satellites.forEach((sat, i) => {
          const a = time * sat.speed + sat.phase;
          const r = sat.orbitR + impulse * 0.3;
          const x = Math.cos(a) * r;
          const z = Math.sin(a) * r;
          const y = Math.sin(a * 1.4 + sat.phase) * sat.yAmp;
          sat.mesh.position.set(x, y, z);
          sat.mesh.rotation.x = time * 0.5 + i;
          sat.mesh.rotation.y = time * 0.4;
          nodeCoords[i + 1].set(x, y, z);
        });

        const beamAttr = beamGeo.getAttribute('position') as THREE.BufferAttribute;
        beamPairs.forEach(([aI, bI], b) => {
          const a = nodeCoords[aI];
          const c = nodeCoords[bI];
          beamAttr.setXYZ(b * 2, a.x, a.y, a.z);
          beamAttr.setXYZ(b * 2 + 1, c.x, c.y, c.z);
        });
        beamAttr.needsUpdate = true;

        const pktAttr = packetGeo.getAttribute('position') as THREE.BufferAttribute;
        packets.forEach((pkt, p) => {
          pkt.progress += pkt.speed * (1 + impulse * 3);
          if (pkt.progress >= 1) {
            pkt.progress = 0;
            [pkt.fromIdx, pkt.toIdx] = [pkt.toIdx, pkt.fromIdx];
          }
          const f = nodeCoords[pkt.fromIdx];
          const t = nodeCoords[pkt.toIdx];
          pktAttr.setXYZ(p, f.x + (t.x - f.x) * pkt.progress, f.y + (t.y - f.y) * pkt.progress, f.z + (t.z - f.z) * pkt.progress);
        });
        pktAttr.needsUpdate = true;

        portals.forEach((p, idx) => {
          p.mesh.rotation.z = p.baseRotZ + Math.sin(time * 0.25 + idx * 0.4) * 0.08;
        });
        corridorMeshes.forEach((cm, idx) => {
          cm.mesh.rotation.x = time * cm.speed;
          cm.mesh.rotation.y = time * cm.speed * 0.7;
          cm.mesh.position.y = cm.baseY + Math.sin(time * 0.5 + idx) * 0.25;
        });

        sancMesh.rotation.y = time * 0.1;
        sancRing.rotation.z = -time * 0.12;

        const targetCamX = (mouse.normX - 0.5) * 1.1 + Math.sin(smoothScroll * Math.PI * 2) * 0.45;
        const targetCamY = 0.6 - (mouse.normY - 0.5) * 0.6 - smoothScroll * 0.5;
        smoothCamX += (targetCamX - smoothCamX) * 0.045;
        smoothCamY += (targetCamY - smoothCamY) * 0.045;
      }

      // The sculpture glides out of frame as the hero ends, so it never sits behind content.
      const exitT = Math.min(1, Math.max(0, (smoothScroll - 0.01) / 0.07));
      const exitE = exitT * exitT * (3 - 2 * exitT);
      coreGroup.position.set(coreBase.x + exitE * 6.5, coreBase.y + exitE * 1.2, coreBase.z - exitE * 3);
      coreGroup.scale.setScalar(coreBaseScale * (1 - exitE * 0.25));
      coreGroup.visible = exitT < 0.999;

      // Continuous Z journey: hero (8.6) → contact (-65)
      const camZ = 8.6 - smoothScroll * 74;
      camera.position.set(smoothCamX, smoothCamY, camZ);
      camera.lookAt(smoothCamX * 0.3, smoothCamY * 0.4 - 0.1, camZ - 9.5);
      camera.rotation.z = reducedMotion ? 0 : Math.sin(smoothScroll * Math.PI * 2) * 0.025;

      // Lights travel with the camera so the corridor stays sculpted
      const heroWeight = Math.max(0, 1 - smoothScroll * 6);
      keyLight.position.set(5, 6, camZ - 2);
      rimLight.position.set(-5 + heroWeight * 2, 1.5, camZ - 10);
      fillLight.position.set(0, -3, camZ - 4);

      beamMat.opacity = 0.1 + impulse * 0.25;

      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        renderer.domElement.style.opacity = '1';
      }
      rafId = requestAnimationFrame(animate);
    };

    // Pause when the tab is hidden
    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        rafId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Lost GPU context → show the CSS fallback instead of a frozen/black canvas
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      running = false;
      cancelAnimationFrame(rafId);
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    rafId = requestAnimationFrame(animate);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [scrollProgressRef, impulseRef]);

  return (
    <div
      ref={containerRef}
      className="world-canvas fixed inset-0 w-full h-full pointer-events-none"
      data-fallback={webglFailed ? 'true' : undefined}
      style={{ zIndex: 1 }}
      aria-hidden="true"
    />
  );
}
