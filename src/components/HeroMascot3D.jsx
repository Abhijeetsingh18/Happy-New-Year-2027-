import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Original procedural 3D chibi anime-inspired New Year mascot ("Nova 2027").
 * Waves playfully, blinks, tracks cursor position, wears glowing headphones & a neon party crown.
 */
function AnimeMascotModel({ moodColor = '#ec4899', boosted = false }) {
  const rootRef = useRef();
  const headRef = useRef();
  const rightArmRef = useRef();
  const leftArmRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const eyeLeftRef = useRef();
  const eyeRightRef = useRef();
  const blinkTimer = useRef(2.5);
  const isBlinking = useRef(false);

  const starGeometry = useMemo(() => {
    const geo = new THREE.OctahedronGeometry(0.16, 0);
    return geo;
  }, []);

  useEffect(() => () => starGeometry.dispose(), [starGeometry]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.pointer;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        x * 0.42 + Math.sin(t * 0.7) * 0.14,
        0.08
      );
      rootRef.current.position.y = Math.sin(t * 2.1) * 0.09 + (boosted ? Math.abs(Math.sin(t * 9)) * 0.25 : 0);
    }

    if (headRef.current) {
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -y * 0.22, 0.1);
      headRef.current.rotation.z = Math.sin(t * 1.6) * 0.06;
    }

    if (rightArmRef.current) {
      const waveSpeed = boosted ? 12 : 4.5;
      rightArmRef.current.rotation.z = -2.1 + Math.sin(t * waveSpeed) * 0.32;
    }
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.5 + Math.cos(t * 2.4) * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.45;
      ring1Ref.current.rotation.x = Math.PI * 0.4 + Math.sin(t * 0.6) * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.32;
      ring2Ref.current.rotation.y = Math.cos(t * 0.5) * 0.35;
    }

    // Periodic cute blink
    blinkTimer.current -= delta;
    if (blinkTimer.current <= 0) {
      isBlinking.current = !isBlinking.current;
      blinkTimer.current = isBlinking.current ? 0.12 : 2.2 + Math.random() * 2.5;
    }
    const targetScaleY = isBlinking.current ? 0.12 : 1;
    if (eyeLeftRef.current && eyeRightRef.current) {
      eyeLeftRef.current.scale.y = THREE.MathUtils.lerp(eyeLeftRef.current.scale.y, targetScaleY, 0.45);
      eyeRightRef.current.scale.y = THREE.MathUtils.lerp(eyeRightRef.current.scale.y, targetScaleY, 0.45);
    }
  });

  return (
    <group>
      {/* Orbital neon celebration rings */}
      <mesh ref={ring1Ref} position={[0, 0.15, -0.3]}>
        <torusGeometry args={[2.05, 0.032, 16, 100]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.15, -0.35]}>
        <torusGeometry args={[2.35, 0.024, 16, 100]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#facc15"
          emissiveIntensity={1.4}
          roughness={0.2}
        />
      </mesh>

      {/* Floating star crystals */}
      {[
        [-1.8, 1.1, 0.4, '#facc15'],
        [1.9, 0.9, 0.3, '#ec4899'],
        [-1.6, -1.0, 0.6, '#22d3ee'],
        [1.6, -0.95, 0.5, '#a855f7'],
      ].map(([px, py, pz, col], i) => (
        <Float key={i} speed={2.5 + i * 0.4} rotationIntensity={1.5} floatIntensity={0.8}>
          <mesh position={[px, py, pz]} geometry={starGeometry}>
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={1.3}
              metalness={0.4}
              roughness={0.15}
            />
          </mesh>
        </Float>
      ))}

      {/* Main chibi mascot */}
      <group ref={rootRef} position={[0, -0.2, 0]} scale={1.08}>
        {/* Torso / futuristic hoodie */}
        <mesh position={[0, -0.78, 0]}>
          <capsuleGeometry args={[0.56, 0.68, 16, 28]} />
          <meshStandardMaterial color="#1e1b4b" roughness={0.45} metalness={0.2} />
        </mesh>
        {/* Hoodie glowing stripe */}
        <mesh position={[0, -0.76, 0.48]}>
          <boxGeometry args={[0.14, 0.82, 0.14]} />
          <meshStandardMaterial
            color={moodColor}
            emissive={moodColor}
            emissiveIntensity={1.4}
            roughness={0.2}
          />
        </mesh>
        {/* Glowing hoodie collar ring */}
        <mesh position={[0, -0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.48, 0.09, 14, 36]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={0.9}
            roughness={0.35}
          />
        </mesh>

        {/* Left arm */}
        <group ref={leftArmRef} position={[-0.64, -0.45, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.16, 0.38, 12, 20]} />
            <meshStandardMaterial color="#2e1065" roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <sphereGeometry args={[0.16, 18, 18]} />
            <meshStandardMaterial color="#ffe4d6" roughness={0.5} />
          </mesh>
        </group>

        {/* Right arm (waving!) */}
        <group ref={rightArmRef} position={[0.64, -0.35, 0.05]}>
          <mesh position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.16, 0.4, 12, 20]} />
            <meshStandardMaterial color="#2e1065" roughness={0.45} />
          </mesh>
          <mesh position={[0, -0.53, 0]}>
            <sphereGeometry args={[0.16, 18, 18]} />
            <meshStandardMaterial color="#ffe4d6" roughness={0.5} />
          </mesh>
        </group>

        {/* Head group */}
        <group ref={headRef} position={[0, 0.56, 0]}>
          {/* Face sphere */}
          <mesh scale={[1.05, 0.96, 0.98]}>
            <sphereGeometry args={[0.78, 32, 32]} />
            <meshStandardMaterial color="#ffebd9" roughness={0.48} metalness={0.04} />
          </mesh>

          {/* Chibi anime hair base cap */}
          <mesh position={[0, 0.14, -0.06]} scale={[1.1, 1.02, 1.06]}>
            <sphereGeometry args={[0.79, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#17143b" roughness={0.32} metalness={0.28} />
          </mesh>

          {/* Stylized anime hair spikes */}
          {[
            [-0.48, 0.52, 0.48, 0.55, 0.25, -0.6],
            [-0.18, 0.56, 0.62, 0.42, 0.08, -0.25],
            [0.2, 0.58, 0.6, 0.45, -0.08, 0.28],
            [0.52, 0.48, 0.45, 0.55, -0.22, 0.62],
            [-0.72, 0.15, 0.25, 0.2, 0.15, -0.95],
            [0.72, 0.15, 0.25, 0.2, -0.15, 0.95],
          ].map(([px, py, pz, rx, ry, rz], i) => (
            <mesh key={i} position={[px, py, pz]} rotation={[rx, ry, rz]}>
              <coneGeometry args={[0.24, 0.58, 8]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#1e1b4b' : '#312e81'}
                emissive={i === 1 || i === 2 ? '#22d3ee' : '#a855f7'}
                emissiveIntensity={0.28}
                roughness={0.3}
              />
            </mesh>
          ))}

          {/* Cute glowing eyes */}
          <group ref={eyeLeftRef} position={[-0.28, -0.02, 0.72]}>
            <mesh>
              <sphereGeometry args={[0.13, 18, 18]} />
              <meshStandardMaterial color="#0f172a" roughness={0.12} metalness={0.4} />
            </mesh>
            <mesh position={[-0.035, 0.04, 0.1]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial color="#ffffff" emissive="#67e8f9" emissiveIntensity={1.5} />
            </mesh>
          </group>
          <group ref={eyeRightRef} position={[0.28, -0.02, 0.72]}>
            <mesh>
              <sphereGeometry args={[0.13, 18, 18]} />
              <meshStandardMaterial color="#0f172a" roughness={0.12} metalness={0.4} />
            </mesh>
            <mesh position={[-0.035, 0.04, 0.1]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial color="#ffffff" emissive="#f472b6" emissiveIntensity={1.5} />
            </mesh>
          </group>

          {/* Rosy anime blush */}
          <mesh position={[-0.44, -0.18, 0.62]} scale={[1.3, 0.65, 0.35]}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={0.5} />
          </mesh>
          <mesh position={[0.44, -0.18, 0.62]} scale={[1.3, 0.65, 0.35]}>
            <sphereGeometry args={[0.11, 14, 14]} />
            <meshStandardMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={0.5} />
          </mesh>

          {/* Happy smile */}
          <mesh position={[0, -0.22, 0.73]} rotation={[0.15, 0, Math.PI]}>
            <torusGeometry args={[0.11, 0.024, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#db2777" emissive="#db2777" emissiveIntensity={0.4} />
          </mesh>

          {/* RGB Pro Headphones */}
          <mesh position={[0, 0.14, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.84, 0.07, 14, 48, Math.PI]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.22} />
          </mesh>
          {[-0.86, 0.86].map((px, i) => (
            <group key={i} position={[px, 0.02, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.26, 0.26, 0.16, 24]} />
                <meshStandardMaterial color="#111827" metalness={0.75} roughness={0.2} />
              </mesh>
              <mesh position={[px > 0 ? 0.09 : -0.09, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.17, 0.032, 12, 28]} />
                <meshStandardMaterial
                  color={i === 0 ? '#22d3ee' : '#ec4899'}
                  emissive={i === 0 ? '#22d3ee' : '#ec4899'}
                  emissiveIntensity={1.8}
                />
              </mesh>
            </group>
          ))}

          {/* Festive Golden Party Crown tilted playfully */}
          <group position={[0.18, 0.9, 0.08]} rotation={[0.08, 0, -0.22]}>
            <mesh>
              <cylinderGeometry args={[0.28, 0.21, 0.22, 6]} />
              <meshStandardMaterial
                color="#facc15"
                emissive="#f59e0b"
                emissiveIntensity={0.55}
                metalness={0.8}
                roughness={0.18}
              />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <sphereGeometry args={[0.07, 14, 14]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#ec4899"
                emissiveIntensity={1.6}
              />
            </mesh>
          </group>
        </group>

        {/* Glowing hover base disc */}
        <mesh position={[0, -1.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.68, 1.05, 48]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#ec4899"
            emissiveIntensity={1.1}
            side={THREE.DoubleSide}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>
    </group>
  );
}

function StaticFallbackMascot() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-purple-400/30 bg-gradient-to-br from-purple-900/40 via-indigo-950/60 to-pink-900/30 p-6 text-center">
      <div className="text-7xl animate-float-slow">🎉</div>
      <p className="mt-4 font-fun text-xl text-yellow-300">Nova 2027</p>
      <p className="mt-1 text-sm text-slate-300">Interactive celebration mascot</p>
    </div>
  );
}

export function HeroMascot3D({ onMascotClick, boosted }) {
  const [moodIndex, setMoodIndex] = useState(0);
  const colors = ['#ec4899', '#22d3ee', '#facc15', '#a855f7'];

  const handleClick = () => {
    setMoodIndex((prev) => (prev + 1) % colors.length);
    onMascotClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Tap Nova the 3D New Year mascot for a funny reaction and confetti"
      className="group relative mx-auto block h-[320px] w-full max-w-[440px] cursor-pointer rounded-3xl bg-transparent p-0 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-yellow-300 sm:h-[380px] lg:h-[430px]"
    >
      {/* Ambient halo behind WebGL canvas */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-purple-600/30 via-pink-500/25 to-cyan-400/25 blur-3xl"
      />
      <WebGLErrorBoundary fallback={<StaticFallbackMascot />}>
        <Suspense fallback={<StaticFallbackMascot />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.35, 5.4], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="h-full w-full"
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 6, 5]} intensity={1.8} color="#fff7ed" />
            <pointLight position={[-4, 2, 3]} intensity={2.2} color="#22d3ee" />
            <pointLight position={[4, -1, 2]} intensity={2.0} color="#ec4899" />
            <pointLight position={[0, 3, -3]} intensity={1.4} color="#facc15" />
            <Sparkles count={45} scale={5} size={3} speed={0.45} color="#facc15" />
            <AnimeMascotModel moodColor={colors[moodIndex]} boosted={boosted} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>

      <span className="pointer-events-none absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-[#0b0b24]/80 px-3.5 py-1 text-xs font-medium text-cyan-200 backdrop-blur-md transition group-hover:border-yellow-300/60 group-hover:text-yellow-200">
        ✨ Tap Nova 3D for fireworks!
      </span>
    </button>
  );
}
