import React, { Component, Suspense, useEffect, useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const GOLD = '#c9a24a';

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const generator = new THREE.PMREMGenerator(gl);
    const environment = generator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;
    scene.environmentIntensity = 0.9;
    return () => {
      scene.environment = null;
      environment.dispose();
      generator.dispose();
    };
  }, [gl, scene]);

  return null;
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

function CakeFallback({ finish, flavour }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_35%,#fbf4e7,#eee2cf)]">
      <svg viewBox="0 0 420 360" className="h-auto w-full max-w-[430px]" role="img" aria-label="Cake preview">
        <defs>
          <linearGradient id="fallback-body" x1="0" x2="1">
            <stop offset="0" stopColor={finish.color} stopOpacity="0.78" />
            <stop offset="0.45" stopColor={finish.color} />
            <stop offset="1" stopColor={finish.color} stopOpacity="0.66" />
          </linearGradient>
          <linearGradient id="fallback-top" x1="0" x2="1">
            <stop offset="0" stopColor={finish.top} stopOpacity="0.8" />
            <stop offset="0.5" stopColor={finish.top} />
            <stop offset="1" stopColor={finish.top} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <ellipse cx="210" cy="314" rx="158" ry="16" fill="#b9a58a" opacity="0.28" />
        <ellipse cx="210" cy="304" rx="152" ry="19" fill="#e8ddca" />
        <ellipse cx="210" cy="299" rx="152" ry="18" fill="#f8efe0" />
        <rect x="98" y="205" width="224" height="94" rx="13" fill="url(#fallback-body)" />
        <ellipse cx="210" cy="205" rx="112" ry="17" fill="url(#fallback-top)" />
        <rect x="136" y="129" width="148" height="78" rx="11" fill="url(#fallback-body)" />
        <ellipse cx="210" cy="129" rx="74" ry="12" fill="url(#fallback-top)" />
        <rect x="104" y="247" width="212" height="7" rx="3.5" fill={flavour.filling} opacity="0.9" />
        <rect x="142" y="166" width="136" height="6" rx="3" fill={flavour.filling} opacity="0.9" />
        <ellipse cx="210" cy="124" rx="74" ry="11" fill="none" stroke={GOLD} strokeWidth="1.4" opacity="0.8" />
        <circle cx="181" cy="118" r="7" fill="#7a1f2b" />
        <circle cx="207" cy="114" r="6" fill="#3e2a4d" />
        <circle cx="234" cy="118" r="7" fill="#6b7a3a" />
        <circle cx="199" cy="108" r="3" fill={GOLD} />
        <circle cx="224" cy="106" r="2.6" fill={GOLD} />
      </svg>
    </div>
  );
}

function GoldFleck({ position, rotation, scale = 1 }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow>
      <tetrahedronGeometry args={[0.055, 0]} />
      <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.22} />
    </mesh>
  );
}

function Berry({ position, color, radius = 0.09 }) {
  return (
    <mesh position={position} castShadow>
      <sphereGeometry args={[radius, 24, 24]} />
      <meshPhysicalMaterial color={color} roughness={0.32} clearcoat={0.65} clearcoatRoughness={0.18} />
    </mesh>
  );
}

function Leaf({ position, rotation }) {
  return (
    <mesh position={position} rotation={rotation} scale={[1.7, 0.22, 0.7]} castShadow>
      <sphereGeometry args={[0.09, 16, 12]} />
      <meshStandardMaterial color="#596b3d" roughness={0.72} />
    </mesh>
  );
}

function makeFrostingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  context.fillStyle = '#808080';
  context.fillRect(0, 0, 256, 256);
  for (let index = 0; index < 220; index += 1) {
    const shade = 110 + Math.floor(Math.random() * 50);
    context.fillStyle = `rgba(${shade},${shade},${shade},0.18)`;
    context.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 5, 1 + Math.random() * 12);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3.5, 1.8);
  return texture;
}

function Candle({ position }) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.022, 0.024, 0.4, 12]} />
        <meshPhysicalMaterial color="#f1e2ca" roughness={0.48} clearcoat={0.25} />
      </mesh>
      <mesh position={[0, 0.215, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.03, 8]} />
        <meshStandardMaterial color="#2a1a10" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.26, 0]} scale={[1, 1.5, 1]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#ffd28c" emissive="#ff8a2a" emissiveIntensity={2.2} />
      </mesh>
    </group>
  );
}

function Flower({ position, color = '#f6ead8' }) {
  const petals = Array.from({ length: 5 }).map((_, index) => {
    const angle = (index / 5) * Math.PI * 2;
    return [Math.cos(angle) * 0.055, 0, Math.sin(angle) * 0.055];
  });
  return (
    <group position={position}>
      {petals.map((petal, index) => (
        <mesh key={index} position={petal} scale={[1.35, 0.35, 0.8]} castShadow>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color={color} roughness={0.62} />
        </mesh>
      ))}
      <mesh position={[0, 0.025, 0]} castShadow>
        <sphereGeometry args={[0.03, 12, 12]} />
        <meshStandardMaterial color={GOLD} metalness={0.75} roughness={0.3} />
      </mesh>
    </group>
  );
}

function PipedEdge({ radius, y, color }) {
  return (
    <group>
      <mesh position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[radius, 0.032, 10, 72]} />
        <meshPhysicalMaterial color={color} roughness={0.36} clearcoat={0.35} clearcoatRoughness={0.22} />
      </mesh>
      {Array.from({ length: 22 }).map((_, index) => {
        const angle = (index / 22) * Math.PI * 2;
        const drop = index % 3 === 0 ? 0.055 : 0.025;
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * radius, y - drop, Math.sin(angle) * radius]}
            scale={[1, 1.7, 1]}
            castShadow
          >
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshPhysicalMaterial color={color} roughness={0.36} clearcoat={0.35} clearcoatRoughness={0.22} />
          </mesh>
        );
      })}
    </group>
  );
}

function Tier({ radius, height, y, finish, flavour, tiers }) {
  const glaze = finish.id === 'cocoa';
  const frostingTexture = useMemo(makeFrostingTexture, []);
  return (
    <group>
      <mesh position={[0, y, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius * 1.012, height, 96]} />
        <meshPhysicalMaterial
          color={finish.color}
          roughness={glaze ? 0.24 : 0.5}
          metalness={glaze ? 0.06 : 0.02}
          clearcoat={glaze ? 1 : 0.3}
          clearcoatRoughness={0.12}
          sheen={glaze ? 0.08 : 0.35}
          sheenColor="#fff3df"
          envMapIntensity={0.8}
          bumpMap={frostingTexture}
          bumpScale={0.012}
        />
      </mesh>

      <mesh position={[0, y - height / 2 + 0.07, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.008, radius * 1.008, 0.08, 96]} />
        <meshPhysicalMaterial color={flavour.filling} roughness={0.42} clearcoat={0.2} />
      </mesh>

      <mesh position={[0, y + height / 2 + 0.032, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 1.03, radius * 1.03, 0.075, 96]} />
        <meshPhysicalMaterial
          color={finish.top}
          roughness={glaze ? 0.2 : 0.4}
          clearcoat={glaze ? 0.95 : 0.2}
          clearcoatRoughness={0.14}
          envMapIntensity={0.9}
        />
      </mesh>

      <PipedEdge
        radius={radius * 1.035}
        y={y + height / 2 + 0.075}
        color={finish.top}
      />

      <mesh position={[0, y - height / 2 + 0.018, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 1.01, 0.014, 8, 96]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.24} />
      </mesh>

      {tiers === 2 && (
        <mesh position={[0, y + height / 2 + 0.078, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius * 0.55, 0.01, 8, 72]} />
          <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.24} />
        </mesh>
      )}
    </group>
  );
}

function CakeModel({ tiers, flavour, finish }) {
  const twoTiers = tiers === 2;
  const cakeBase = 0.02;
  const bottomHeight = twoTiers ? 1.08 : 1.24;
  const bottomY = cakeBase + bottomHeight / 2;
  const topHeight = 0.8;
  const topY = cakeBase + bottomHeight + topHeight / 2;
  const topRadius = 0.82;

  return (
    <group position={[0, 0.04, 0]} rotation={[0, -0.2, 0]}>
      <mesh position={[0, -0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.58, 1.52, 0.13, 96]} />
        <meshPhysicalMaterial color="#2f2119" roughness={0.16} metalness={0.25} clearcoat={0.8} clearcoatRoughness={0.1} />
      </mesh>
      <mesh position={[0, -0.035, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.57, 0.015, 8, 96]} />
        <meshStandardMaterial color={GOLD} metalness={0.92} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.168, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.53, 0.01, 8, 96]} />
        <meshStandardMaterial color={GOLD} metalness={0.75} roughness={0.28} />
      </mesh>

      <mesh position={[0, -0.008, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.4, 1.4, 0.065, 96]} />
        <meshPhysicalMaterial color="#d8c3a5" roughness={0.32} metalness={0.02} clearcoat={0.3} />
      </mesh>
      <mesh position={[0, 0.025, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.011, 8, 96]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.22} />
      </mesh>

      <Tier radius={1.26} height={bottomHeight} y={bottomY} finish={finish} flavour={flavour} tiers={tiers} />

      {twoTiers && (
        <Tier radius={topRadius} height={topHeight} y={topY} finish={finish} flavour={flavour} tiers={1} />
      )}

      <group position={[0, twoTiers ? topY + topHeight / 2 + 0.105 : bottomY + bottomHeight / 2 + 0.105, 0]}>
        <Berry position={[-0.43, 0, 0.1]} color="#7a1f2b" radius={0.11} />
        <Berry position={[-0.05, 0.015, 0.34]} color="#3e2a4d" radius={0.095} />
        <Berry position={[0.39, -0.01, 0.12]} color="#6b7a3a" radius={0.105} />
        <Berry position={[0.12, 0.03, -0.36]} color="#8a2c3b" radius={0.09} />
        <Berry position={[-0.3, 0.01, -0.24]} color="#4a2b55" radius={0.085} />
        <Leaf position={[-0.22, 0.01, 0.26]} rotation={[0.1, 0.7, 0.25]} />
        <Leaf position={[0.26, 0, -0.2]} rotation={[0.2, -0.5, -0.2]} />
        <Leaf position={[0.02, 0, 0.48]} rotation={[0.3, 0.2, 0.1]} />
        <Leaf position={[-0.48, 0, -0.04]} rotation={[0.4, -0.2, 0.3]} />
        <Flower position={[0.2, 0.06, -0.18]} color="#f8ecdc" />
        <Flower position={[-0.52, 0.05, -0.28]} color="#e7b7b1" />
        <GoldFleck position={[0.18, 0.1, 0.2]} rotation={[0.4, 0.3, 0.2]} />
        <GoldFleck position={[-0.4, 0.12, -0.1]} rotation={[0.2, 0.5, 0.6]} scale={0.8} />
        <GoldFleck position={[0.48, 0.08, -0.18]} rotation={[0.6, 0.2, 0.4]} scale={0.9} />
        <GoldFleck position={[-0.08, 0.14, -0.42]} rotation={[0.3, 0.8, 0.2]} scale={0.75} />
        <GoldFleck position={[0.28, 0.16, 0.1]} rotation={[0.1, 0.2, 0.5]} scale={0.6} />
      </group>

      {twoTiers && (
        <group>
          <Berry position={[0.62, 1.62, 0.46]} color="#7a1f2b" radius={0.1} />
          <Berry position={[0.72, 1.38, 0.56]} color="#3e2a4d" radius={0.085} />
          <Berry position={[0.86, 1.14, 0.42]} color="#8a2c3b" radius={0.095} />
          <Flower position={[0.5, 1.5, 0.66]} color="#f8ecdc" />
          <Flower position={[0.72, 1.2, 0.7]} color="#e7b7b1" />
          <Leaf position={[0.55, 1.72, 0.52]} rotation={[0.3, 0.9, 0.5]} />
          <Leaf position={[0.88, 1.5, 0.48]} rotation={[0.5, 0.4, -0.3]} />
          <Leaf position={[0.96, 1.24, 0.34]} rotation={[0.2, 0.8, 0.4]} />
          <GoldFleck position={[0.78, 1.52, 0.56]} rotation={[0.5, 0.2, 0.6]} scale={0.9} />
          <GoldFleck position={[0.92, 1.32, 0.48]} rotation={[0.3, 0.6, 0.2]} scale={0.7} />
        </group>
      )}

      <group position={[0, twoTiers ? topY + topHeight / 2 : bottomY + bottomHeight / 2, 0]}>
        <Candle position={[-0.32, 0.22, -0.2]} />
        <Candle position={[0.02, 0.26, -0.34]} />
        <Candle position={[0.34, 0.2, -0.16]} />
      </group>
    </group>
  );
}

function Scene({ tiers, flavour, finish }) {
  return (
    <>
      <StudioEnvironment />
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4.5, 7, 5]}
        intensity={3.2}
        color="#fff0d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[-5, 3.5, -2]} intensity={1.8} color="#dfe9ff" />
      <pointLight position={[0, 4.5, 3]} intensity={4.5} distance={9} color="#ffe5c2" />
      <pointLight position={[0, 2.6, 0]} intensity={1.2} distance={2.4} color="#ffc98a" />
      <mesh position={[0, -0.245, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[6, 96]} />
        <meshPhysicalMaterial color="#1b110c" roughness={0.16} metalness={0.35} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
      <CakeModel tiers={tiers} flavour={flavour} finish={finish} />
      <ContactShadows position={[0, -0.235, 0]} opacity={0.4} scale={7.5} blur={2.4} far={3} color="#080504" />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.55}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 1.9}
        target={[0, 0.75, 0]}
      />
    </>
  );
}

const CakePreview = ({ tiers, flavour, finish, inscription }) => {
  return (
    <div className="w-full">
      <div className="cake-stage relative h-[440px] w-full overflow-hidden border border-line bg-[radial-gradient(circle_at_50%_28%,#4a3325,#1a0f0a_74%)] sm:h-[500px]">
        <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 border border-white/10 bg-black/25 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f4e7d5]/70 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d9a05b]" />
          Live 3D
        </div>
        <div className="pointer-events-none absolute right-4 top-4 z-10 border border-white/10 bg-black/25 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#f4e7d5]/60 backdrop-blur">
          360°
        </div>
        <SceneBoundary fallback={<CakeFallback finish={finish} flavour={flavour} />}>
          <Canvas
            shadows="percentage"
            dpr={[1, 1.8]}
            camera={{ position: [0, 2.15, 6.4], fov: 33 }}
            gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
            style={{ height: '100%', width: '100%' }}
          >
            <Suspense fallback={null}>
              <Scene tiers={tiers} flavour={flavour} finish={finish} />
            </Suspense>
          </Canvas>
        </SceneBoundary>
        <div className="pointer-events-none absolute bottom-4 left-0 right-0 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-[#f4e7d5]/45">
          Drag to rotate
        </div>
      </div>

      {inscription && (
        <div className="mx-auto mt-5 max-w-[320px] border border-line bg-paper px-5 py-3 text-center font-serif text-xl italic leading-snug text-ink">
          {inscription}
        </div>
      )}
    </div>
  );
};

export default CakePreview;
