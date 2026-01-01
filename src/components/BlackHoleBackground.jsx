import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const ImageBlackHole = () => {
  const texture = useTexture('blackhole.jpg');
  const { viewport } = useThree();
  const meshRef = useRef();

  // Calculate aspect ratio
  const imgAspect = 16 / 9; // Approx
  const planeWidth = imgAspect;
  const planeHeight = 1;

  // Scale to cover logic - adjusted for Z position of -60
  // Camera is at Z=5. Image at Z=-60. Distance = 65.
  // Viewport is at Z=0 (Dist=5).
  // Scale factor = 65 / 5 = 13.
  const distance = 65;
  const cameraZ = 5;
  const distanceFactor = distance / cameraZ;

  const scale = Math.max(viewport.width / planeWidth, viewport.height / planeHeight) * distanceFactor;

  useFrame(() => {
    if (meshRef.current) {
      const scrollY = window.scrollY;
      // Start fading immediately, fully faded by 700px (when content is gone)
      const newOpacity = Math.max(0, 1 - scrollY / 700);
      meshRef.current.material.opacity = newOpacity;
    }
  });

  return (
    <mesh ref={meshRef} scale={[scale, scale, 1]} position={[0, 0, -60]}>
      <planeGeometry args={[planeWidth, planeHeight]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={1}
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
      // Ensure it doesn't sort strangely, but physical Z should fix it.
      />
    </mesh>
  );
};

// Parallax wrapper that subtly shifts the whole field with the cursor
const ParallaxGroup = ({ children }) => {
  const groupRef = useRef();
  const target = useRef({ x: 0, y: 0 });

  useFrame(({ pointer }) => {
    if (!groupRef.current) return;
    const isDesktop = typeof window !== 'undefined' ? window.innerWidth > 768 : true;
    const targetX = isDesktop ? pointer.x * 2.0 : 0;
    const targetY = isDesktop ? pointer.y * 1.5 : 0;

    target.current.x = THREE.MathUtils.lerp(target.current.x, targetX, 0.05);
    target.current.y = THREE.MathUtils.lerp(target.current.y, targetY, 0.05);

    // Add a subtle constant organic drift
    groupRef.current.rotation.z += 0.0001;

    // Mouse parallax
    groupRef.current.position.x = target.current.x * 0.8;
    groupRef.current.position.y = target.current.y * -0.8;
    groupRef.current.rotation.y = target.current.x * 0.12;
    groupRef.current.rotation.x = target.current.y * -0.12;
  });

  return <group ref={groupRef}>{children}</group>;
};

// Tiny drifting particles behind the hero content
const DriftingParticles = ({ count = 850 }) => {
  const pointsRef = useRef();
  const bounds = 80;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * bounds * 2;
      arr[i3 + 1] = (Math.random() - 0.5) * bounds * 2;
      arr[i3 + 2] = -40 + Math.random() * 60;
    }
    return arr;
  }, [count]);

  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = (Math.random() - 0.5) * 0.01;
      arr[i3 + 1] = (Math.random() - 0.5) * 0.01;
      arr[i3 + 2] = (Math.random() - 0.5) * 0.006;
    }
    return arr;
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    const arr = positionsAttr.array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] += velocities[i3];
      arr[i3 + 1] += velocities[i3 + 1];
      arr[i3 + 2] += velocities[i3 + 2];

      // wrap around bounds to keep particles on screen
      if (arr[i3] > bounds) arr[i3] = -bounds;
      if (arr[i3] < -bounds) arr[i3] = bounds;
      if (arr[i3 + 1] > bounds) arr[i3 + 1] = -bounds;
      if (arr[i3 + 1] < -bounds) arr[i3 + 1] = bounds;
      if (arr[i3 + 2] > 40) arr[i3 + 2] = -40;
      if (arr[i3 + 2] < -60) arr[i3 + 2] = 40;
    }

    positionsAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#9fb5ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

// Custom moving stars that get pulled in and stretch on scroll
const MovingStars = () => {
  const count = 1500;
  const mesh = useRef();
  const warp = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const speed = 0.05 + Math.random() / 50;
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = (Math.random() - 0.5) * 100;
      temp.push({ speed, x, y, z });
    }
    return temp;
  }, [count]);

  useFrame(() => {
    if (!mesh.current) return;

    const targetWarp = typeof window !== 'undefined'
      ? Math.min(window.scrollY / (window.innerHeight || 1), 1.2)
      : 0;
    warp.current = THREE.MathUtils.lerp(warp.current, targetWarp, 0.08);

    const speedBoost = 1 + warp.current * 3;
    const stretch = 1 + warp.current * 3.5;

    particles.forEach((particle, i) => {
      particle.z += particle.speed * speedBoost;
      if (particle.z > 20) particle.z = -50;

      dummy.position.set(particle.x, particle.y, particle.z);

      const baseScale = Math.max(0.2, Math.min(0.4, (particle.z + 50) / 90));
      dummy.scale.set(baseScale, baseScale, baseScale * stretch);

      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;

    mesh.current.material.opacity = 0.7 + warp.current * 0.3;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
    </instancedMesh>
  );
};

const BlackHoleBackground = () => {
  // Use the full viewport as the event source so parallax works anywhere on screen
  const eventSource = typeof document !== 'undefined'
    ? (document.documentElement || document.body)
    : undefined;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      zIndex: 0,
      background: 'radial-gradient(circle at center, #1a1a2e 0%, #000000 100%)'
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        eventSource={eventSource}
        eventPrefix="client"
      >
        <React.Suspense fallback={null}>
          {/* Keep the hero image fixed; wrap only stars/particles in parallax */}
          <ImageBlackHole />
          <ParallaxGroup>
            <Stars radius={140} depth={70} count={9800} factor={6} saturation={0} fade speed={1.8} />
            <DriftingParticles />
            <MovingStars />
          </ParallaxGroup>
          <ambientLight intensity={0.5} />
        </React.Suspense>
      </Canvas>
    </div>
  );
};

export default BlackHoleBackground;
