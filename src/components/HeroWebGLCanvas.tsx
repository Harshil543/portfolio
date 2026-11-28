import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { getMousePos } from '@/hooks/useMousePosition';
import { prefersReducedMotion } from '@/lib/gsap';

interface HeroWebGLCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  impulseRef?: React.MutableRefObject<number>;
}

interface DataPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

/**
 * 3D Forward-Deployed-Engineer WebGL Scene:
 * - Animated 3D perspective wave-mesh terrain floor & upper horizon grid
 * - Central holographic TorusKnot + polyhedral MCP core + counter-rotating gyroscope rings
 * - Varied orbiting 3D objects (crystalline octahedra, data cubes, server monolith prisms)
 * - Streaming data packets along 3D agentic beams
 * - Mouse-driven 3D camera orbit, click energy impulse & scroll Z-axis flythrough
 */
export function HeroWebGLCanvas({ scrollProgressRef, impulseRef }: HeroWebGLCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.045);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 120);
    camera.position.set(0, 0.85, 8.6);

    // Subtle 3D lighting for shaded 3D objects
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);
    const goldLight = new THREE.PointLight(0xd4af37, 2.6, 28);
    goldLight.position.set(5, 4, 5);
    scene.add(goldLight);
    const cyanLight = new THREE.PointLight(0x00b4d8, 2.8, 28);
    cyanLight.position.set(-5, -2, 4);
    scene.add(cyanLight);
    const emeraldLight = new THREE.PointLight(0x46f245, 2.0, 22);
    emeraldLight.position.set(0, 3, -4);
    scene.add(emeraldLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // -----------------------------------------------------------------------
    // 1. 3D Perspective Wave Terrain Grid & Upper Horizon Grid
    // -----------------------------------------------------------------------
    const gridW = 36;
    const gridD = 36;
    const segX = 44;
    const segZ = 44;
    const terrainGeo = new THREE.PlaneGeometry(gridW, gridD, segX, segZ);
    terrainGeo.rotateX(-Math.PI / 2);

    const terrainPos = terrainGeo.attributes.position as THREE.BufferAttribute;
    const terrainBaseY = new Float32Array(terrainPos.count);
    for (let i = 0; i < terrainPos.count; i++) {
      terrainBaseY[i] = terrainPos.getY(i);
    }

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x00b4d8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(0, -2.55, -6);
    worldGroup.add(terrainMesh);

    const ceilingGeo = new THREE.PlaneGeometry(34, 34, 24, 24);
    ceilingGeo.rotateX(Math.PI / 2);
    const ceilingMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const ceilingMesh = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceilingMesh.position.set(0, 4.4, -8);
    worldGroup.add(ceilingMesh);

    // -----------------------------------------------------------------------
    // 2. Central 3D Sculptural Core (TorusKnot + Polyhedral Shell + Gyro Rings)
    // -----------------------------------------------------------------------
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0.15, -0.5);
    worldGroup.add(coreGroup);

    const knotGeo = new THREE.TorusKnotGeometry(0.68, 0.16, 96, 16, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x101820,
      emissive: 0x00587a,
      emissiveIntensity: 0.75,
      metalness: 0.85,
      roughness: 0.2,
      wireframe: false,
      transparent: true,
      opacity: 0.82,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0x46f245,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const knotWire = new THREE.Mesh(knotGeo, knotWireMat);
    knotWire.scale.setScalar(1.03);
    coreGroup.add(knotWire);

    const outerCoreGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const outerCoreWireGeo = new THREE.WireframeGeometry(outerCoreGeo);
    const outerCoreMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.36,
    });
    const outerCore = new THREE.LineSegments(outerCoreWireGeo, outerCoreMat);
    coreGroup.add(outerCore);

    const midCoreGeo = new THREE.DodecahedronGeometry(1.48, 0);
    const midCoreWireGeo = new THREE.WireframeGeometry(midCoreGeo);
    const midCoreMat = new THREE.LineBasicMaterial({
      color: 0x00b4d8,
      transparent: true,
      opacity: 0.4,
    });
    const midCore = new THREE.LineSegments(midCoreWireGeo, midCoreMat);
    coreGroup.add(midCore);

    // 3 Counter-rotating Gyroscope Rings
    const gyroConfigs = [
      { radius: 2.95, tube: 0.015, color: 0x00b4d8, opacity: 0.34, rx: 0.72, ry: 0.25 },
      { radius: 3.45, tube: 0.013, color: 0xd4af37, opacity: 0.3, rx: -0.64, ry: 0.55 },
      { radius: 4.05, tube: 0.011, color: 0x46f245, opacity: 0.24, rx: 0.25, ry: -0.78 },
    ];
    const gyroMeshes: THREE.Mesh[] = [];
    const gyroGeos: THREE.BufferGeometry[] = [];
    const gyroMats: THREE.Material[] = [];

    gyroConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 10, 128);
      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = cfg.rx;
      mesh.rotation.y = cfg.ry;
      coreGroup.add(mesh);
      gyroMeshes.push(mesh);
      gyroGeos.push(geo);
      gyroMats.push(mat);
    });

    // -----------------------------------------------------------------------
    // 3. Varied Orbiting 3D Objects (Cubes, Server Prisms, Crystals, Toroids)
    // -----------------------------------------------------------------------
    const cubeGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    const prismGeo = new THREE.BoxGeometry(0.22, 0.44, 0.22);
    const crystalGeo = new THREE.OctahedronGeometry(0.22, 0);
    const miniTorusGeo = new THREE.TorusGeometry(0.2, 0.06, 10, 28);
    const satHaloGeo = new THREE.RingGeometry(0.32, 0.36, 24);

    const shapePool = [cubeGeo, prismGeo, crystalGeo, miniTorusGeo];

    interface SatelliteSpec {
      group: THREE.Group;
      orbitR: number;
      speed: number;
      phase: number;
      tiltX: number;
      tiltZ: number;
      yAmp: number;
      solidMat: THREE.MeshStandardMaterial;
      wireMat: THREE.MeshBasicMaterial;
      haloMat: THREE.MeshBasicMaterial;
    }

    const satelliteCount = 8;
    const satellites: SatelliteSpec[] = [];
    const satColors = [0x46f245, 0x00b4d8, 0xd4af37, 0x00b4d8, 0x46f245, 0xd4af37, 0x00b4d8, 0x46f245];

    for (let i = 0; i < satelliteCount; i++) {
      const g = new THREE.Group();
      const geom = shapePool[i % shapePool.length];
      const col = satColors[i];

      const solidMat = new THREE.MeshStandardMaterial({
        color: 0x141418,
        emissive: col,
        emissiveIntensity: 0.35,
        metalness: 0.75,
        roughness: 0.25,
        transparent: true,
        opacity: 0.9,
      });
      const solidMesh = new THREE.Mesh(geom, solidMat);
      g.add(solidMesh);

      const wireMat = new THREE.MeshBasicMaterial({
        color: col,
        wireframe: true,
        transparent: true,
        opacity: 0.7,
      });
      const wireMesh = new THREE.Mesh(geom, wireMat);
      wireMesh.scale.setScalar(1.12);
      g.add(wireMesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: col,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.48,
      });
      const halo = new THREE.Mesh(satHaloGeo, haloMat);
      halo.rotation.x = Math.PI / 2;
      g.add(halo);

      coreGroup.add(g);
      satellites.push({
        group: g,
        orbitR: 2.85 + (i % 3) * 0.85,
        speed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.08),
        phase: (i / satelliteCount) * Math.PI * 2,
        tiltX: ((i % 3) - 1) * 0.45,
        tiltZ: ((i % 2) - 0.5) * 0.55,
        yAmp: 0.8 + (i % 3) * 0.45,
        solidMat,
        wireMat,
        haloMat,
      });
    }

    // Dynamic 3D beams linking core (0) + satellites (1..N)
    const beamPairs: [number, number][] = [];
    for (let i = 0; i < satelliteCount; i++) {
      beamPairs.push([0, i + 1]);
      beamPairs.push([i + 1, ((i + 1) % satelliteCount) + 1]);
      if (i % 2 === 0) {
        beamPairs.push([i + 1, ((i + 3) % satelliteCount) + 1]);
      }
    }

    const beamPositions = new Float32Array(beamPairs.length * 6);
    const beamGeo = new THREE.BufferGeometry();
    beamGeo.setAttribute('position', new THREE.BufferAttribute(beamPositions, 3));
    const beamMat = new THREE.LineBasicMaterial({
      color: 0x00b4d8,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const beams = new THREE.LineSegments(beamGeo, beamMat);
    coreGroup.add(beams);

    // -----------------------------------------------------------------------
    // 4. Streaming Data Packets & Floating 3D Depth Field
    // -----------------------------------------------------------------------
    const packetCount = 48;
    const packets: DataPacket[] = Array.from({ length: packetCount }, (_, idx) => {
      const pair = beamPairs[idx % beamPairs.length];
      return {
        fromIdx: idx % 2 === 0 ? pair[0] : pair[1],
        toIdx: idx % 2 === 0 ? pair[1] : pair[0],
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.012,
      };
    });

    const packetPositions = new Float32Array(packetCount * 3);
    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    const packetMat = new THREE.PointsMaterial({
      color: 0x46f245,
      size: 0.12,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const packetPoints = new THREE.Points(packetGeo, packetMat);
    coreGroup.add(packetPoints);

    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xd4af37),
      new THREE.Color(0x00b4d8),
      new THREE.Color(0x46f245),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 24;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 2;

      const c = palette[i % palette.length];
      starColors[i * 3] = c.r;
      starColors[i * 3 + 1] = c.g;
      starColors[i * 3 + 2] = c.b;
    }

    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starsGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starsMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    worldGroup.add(stars);

    let rafId = 0;
    let time = 0;
    let smoothCamX = 0;
    let smoothCamY = 0.85;

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    const nodeCoords: THREE.Vector3[] = Array.from(
      { length: satelliteCount + 1 },
      () => new THREE.Vector3()
    );

    const animate = () => {
      if (!renderer) return;

      const scrollProgress = Math.min(1, Math.max(0, scrollProgressRef.current));
      const mouse = getMousePos();

      // Decay click impulse smoothly
      let impulse = 0;
      if (impulseRef && impulseRef.current > 0.001) {
        impulse = impulseRef.current;
        impulseRef.current *= 0.94;
      } else if (impulseRef) {
        impulseRef.current = 0;
      }

      if (!reducedMotion) {
        time += 0.012 + impulse * 0.04;

        for (let i = 0; i < terrainPos.count; i++) {
          const x = terrainPos.getX(i);
          const z = terrainPos.getZ(i);
          const wave =
            Math.sin(x * 0.35 + time * 1.1) * 0.42 +
            Math.cos(z * 0.32 - time * 0.9) * 0.42 +
            Math.sin((x + z) * 0.2 + time * 0.6) * 0.22;
          terrainPos.setY(i, terrainBaseY[i] + wave);
        }
        terrainPos.needsUpdate = true;

        const knotScale = 1 + impulse * 0.22;
        knotMesh.scale.setScalar(knotScale);
        knotWire.scale.setScalar(knotScale * 1.03);
        knotMesh.rotation.x = time * 0.45;
        knotMesh.rotation.y = time * 0.65 + scrollProgress * 2.0;
        knotWire.rotation.copy(knotMesh.rotation);
        knotMat.emissiveIntensity = 0.75 + impulse * 1.1;

        outerCore.rotation.y = time * 0.28 + scrollProgress * 1.8;
        outerCore.rotation.x = time * 0.14;
        midCore.rotation.y = -time * 0.45 - scrollProgress * 2.2;
        midCore.rotation.z = time * 0.22;

        gyroMeshes[0].rotation.z = time * 0.32;
        gyroMeshes[1].rotation.z = -time * 0.26;
        gyroMeshes[2].rotation.x += 0.003;
        gyroMeshes[2].rotation.z = time * 0.18;

        satellites.forEach((sat, i) => {
          const angle = time * sat.speed + sat.phase;
          const r = sat.orbitR + impulse * 0.45;
          const x = Math.cos(angle) * r;
          const z = Math.sin(angle) * r;
          const y = Math.sin(angle * 1.5 + sat.phase) * sat.yAmp;

          sat.group.position.set(x, y, z);
          sat.group.rotation.x = time * 0.8 + sat.tiltX;
          sat.group.rotation.y = time * 0.6 + sat.tiltZ;
          nodeCoords[i + 1].set(x, y, z);
        });

        const beamAttr = beamGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let b = 0; b < beamPairs.length; b++) {
          const [aIdx, bIdx] = beamPairs[b];
          const a = nodeCoords[aIdx];
          const c = nodeCoords[bIdx];
          beamAttr.setXYZ(b * 2, a.x, a.y, a.z);
          beamAttr.setXYZ(b * 2 + 1, c.x, c.y, c.z);
        }
        beamAttr.needsUpdate = true;

        const pktAttr = packetGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let p = 0; p < packetCount; p++) {
          const pkt = packets[p];
          pkt.progress += pkt.speed * (1 + impulse * 3.5);
          if (pkt.progress >= 1) {
            pkt.progress = 0;
            const tmp = pkt.fromIdx;
            pkt.fromIdx = pkt.toIdx;
            pkt.toIdx = tmp;
          }
          const from = nodeCoords[pkt.fromIdx];
          const to = nodeCoords[pkt.toIdx];
          pktAttr.setXYZ(
            p,
            from.x + (to.x - from.x) * pkt.progress,
            from.y + (to.y - from.y) * pkt.progress,
            from.z + (to.z - from.z) * pkt.progress
          );
        }
        pktAttr.needsUpdate = true;

        const targetCamX = mouse.normX * 1.45;
        const targetCamY = 0.85 - mouse.normY * 0.75 - scrollProgress * 0.9;
        smoothCamX += (targetCamX - smoothCamX) * 0.05;
        smoothCamY += (targetCamY - smoothCamY) * 0.05;
      }

      camera.position.x = smoothCamX;
      camera.position.y = smoothCamY;
      camera.position.z = 8.6 - scrollProgress * 8.2;
      camera.rotation.z = reducedMotion ? 0 : scrollProgress * 0.25;
      camera.lookAt(smoothCamX * 0.25, 0.1 - scrollProgress * 0.35, -1.5);

      const fade = Math.max(0.06, 1 - scrollProgress * 0.88);
      terrainMat.opacity = 0.24 * fade;
      ceilingMat.opacity = 0.08 * fade;
      knotMat.opacity = 0.82 * fade;
      knotWireMat.opacity = 0.25 * fade;
      outerCoreMat.opacity = 0.36 * fade;
      midCoreMat.opacity = 0.4 * fade;
      beamMat.opacity = (0.3 + impulse * 0.35) * fade;
      packetMat.opacity = 0.95 * fade;
      starsMat.opacity = 0.78 * fade;
      gyroMats.forEach((m, idx) => {
        m.opacity = gyroConfigs[idx].opacity * fade;
      });
      satellites.forEach((s) => {
        s.solidMat.opacity = 0.9 * fade;
        s.wireMat.opacity = 0.7 * fade;
        s.haloMat.opacity = 0.48 * fade;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);

      terrainGeo.dispose();
      terrainMat.dispose();
      ceilingGeo.dispose();
      ceilingMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      knotWireMat.dispose();
      outerCoreGeo.dispose();
      outerCoreWireGeo.dispose();
      outerCoreMat.dispose();
      midCoreGeo.dispose();
      midCoreWireGeo.dispose();
      midCoreMat.dispose();
      cubeGeo.dispose();
      prismGeo.dispose();
      crystalGeo.dispose();
      miniTorusGeo.dispose();
      satHaloGeo.dispose();
      beamGeo.dispose();
      beamMat.dispose();
      packetGeo.dispose();
      packetMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      gyroGeos.forEach((g) => g.dispose());
      gyroMats.forEach((m) => m.dispose());
      satellites.forEach((s) => {
        s.solidMat.dispose();
        s.wireMat.dispose();
        s.haloMat.dispose();
      });

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [scrollProgressRef, impulseRef]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
