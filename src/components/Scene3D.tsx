import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import type { Mesh } from "three";
import * as THREE from "three";

const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

function useWindowPointer() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function smoothMouse() {
  mouse.x += (mouse.tx - mouse.x) * 0.08;
  mouse.y += (mouse.ty - mouse.y) * 0.08;
}


function GalaxyDust() {
  const points = useRef<THREE.Points>(null);
  const count = 900;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2 + Math.random() * 10;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 5;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(a) * r - 4;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.012;
    points.current.rotation.x = THREE.MathUtils.lerp(
      points.current.rotation.x,
      mouse.y * 0.08,
      0.05
    );
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#e8e8f0"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DistantPlanet({
  position,
  color,
  emissive,
  size,
  speed = 0.1,
}: {
  position: [number, number, number];
  color: string;
  emissive: string;
  size: number;
  speed?: number;
}) {
  const mesh = useRef<Mesh>(null);
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * speed;
    if (group.current) {
      group.current.position.x = position[0] + mouse.x * 0.45;
      group.current.position.y = position[1] + mouse.y * 0.3;
    }
  });

  return (
    <group ref={group} position={position}>
      <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.4}>
        <mesh ref={mesh}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive}
            emissiveIntensity={0.35}
            metalness={0.2}
            roughness={0.7}
          />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitRing({ position }: { position: [number, number, number] }) {
  const mesh = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.z += delta * 0.08;
    mesh.current.position.x = position[0] + mouse.x * 0.45;
    mesh.current.position.y = position[1] + mouse.y * 0.3;
  });

  return (
    <mesh ref={mesh} position={position} rotation={[0.9, 0.2, 0]}>
      <torusGeometry args={[1.1, 0.012, 12, 100]} />
      <meshBasicMaterial color="#9ec8ff" transparent opacity={0.28} />
    </mesh>
  );
}

function MouseLights() {
  const a = useRef<THREE.PointLight>(null);
  const b = useRef<THREE.PointLight>(null);
  const c = useRef<THREE.PointLight>(null);

  useFrame(() => {
    smoothMouse();
    const x = mouse.x * 5;
    const y = mouse.y * 3.2;
    if (a.current) {
      a.current.position.x = THREE.MathUtils.lerp(a.current.position.x, x * 1.2, 0.1);
      a.current.position.y = THREE.MathUtils.lerp(a.current.position.y, y * 1.1, 0.1);
      a.current.intensity = 1.1 + Math.abs(mouse.x) * 0.5;
    }
    if (b.current) {
      b.current.position.x = THREE.MathUtils.lerp(b.current.position.x, -x * 0.9 - 1.5, 0.07);
      b.current.position.y = THREE.MathUtils.lerp(b.current.position.y, -y * 0.8, 0.07);
    }
    if (c.current) {
      c.current.position.x = THREE.MathUtils.lerp(c.current.position.x, x * 0.4, 0.06);
      c.current.position.y = THREE.MathUtils.lerp(c.current.position.y, 2 + y * 0.5, 0.06);
    }
  });

  return (
    <>
      <pointLight ref={a} position={[2, 1, 3]} intensity={1.2} color="#f0c8d4" distance={14} />
      <pointLight ref={b} position={[-3, -1, 2]} intensity={0.9} color="#c43b5e" distance={12} />
      <pointLight ref={c} position={[0, 3, -2]} intensity={0.7} color="#7aa8ff" distance={16} />
    </>
  );
}

function SpaceScene() {
  useWindowPointer();
  const camGroup = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!camGroup.current) return;
    camGroup.current.rotation.y = THREE.MathUtils.lerp(
      camGroup.current.rotation.y,
      mouse.x * 0.06,
      0.04
    );
    camGroup.current.rotation.x = THREE.MathUtils.lerp(
      camGroup.current.rotation.x,
      -mouse.y * 0.04,
      0.04
    );
  });

  return (
    <group ref={camGroup}>
      <color attach="background" args={["#02010a"]} />
      <fog attach="fog" args={["#000000", 12, 28]} />
      <ambientLight intensity={0.18} />
      <MouseLights />

      <Stars
        radius={80}
        depth={60}
        count={3500}
        factor={3.2}
        saturation={0}
        fade
        speed={0.6}
      />
      <GalaxyDust />

      <DistantPlanet
        position={[4.2, 1.4, -6]}
        color="#6b1835"
        emissive="#3d0f22"
        size={0.55}
        speed={0.08}
      />
      <OrbitRing position={[4.2, 1.4, -6]} />

      <DistantPlanet
        position={[-4.5, -1.2, -7]}
        color="#1a2f5c"
        emissive="#0d1a35"
        size={0.35}
        speed={0.12}
      />

      <Sparkles
        count={80}
        scale={[14, 8, 6]}
        size={2.5}
        speed={0.25}
        opacity={0.45}
        color="#f0c8d4"
      />
      <Sparkles
        count={50}
        scale={[12, 7, 5]}
        size={1.8}
        speed={0.4}
        opacity={0.35}
        color="#9ec8ff"
      />
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="canvas-layer" aria-hidden>
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <SpaceScene />
      </Canvas>
    </div>
  );
}


