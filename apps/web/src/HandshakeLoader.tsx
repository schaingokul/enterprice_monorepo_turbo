import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

/**
 * HandshakeLoader
 *
 * Install:
 *   npm i three @react-three/fiber @react-three/drei
 *
 * Usage:
 *   <HandshakeLoader loading={true} label="Connecting..." />
 *
 * The scene is intentionally built from 3D primitives so it is editable,
 * responsive, and does not depend on external character models or image assets.
 */

type LoaderProps = {
  loading?: boolean;
  label?: string;
  /** Set false if you want a static, non-interactive camera. */
  allowOrbit?: boolean;
};

const INK = "#11104f";
const BLUE = "#514cf2";
const PALE = "#f4f5ff";
const WHITE = "#ffffff";

function Capsule({
  position,
  rotation,
  radius = 0.12,
  length = 0.6,
  color = WHITE,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  radius?: number;
  length?: number;
  color?: string;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <capsuleGeometry args={[radius, length, 8, 16]} />
      <meshStandardMaterial color={color} roughness={0.58} />
    </mesh>
  );
}

function Person({
  side,
  shirtColor,
}: {
  side: "left" | "right";
  shirtColor: string;
}) {
  const group = useRef<THREE.Group>(null);
  const arm = useRef<THREE.Group>(null);
  const isLeft = side === "left";
  const x = isLeft ? -1.18 : 1.18;
  const direction = isLeft ? 1 : -1;

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (group.current) {
      group.current.position.y = -0.1 + Math.sin(t * 1.8 + (isLeft ? 0 : 0.7)) * 0.035;
      group.current.rotation.z = Math.sin(t * 1.3 + (isLeft ? 0 : Math.PI)) * 0.018;
    }
    if (arm.current) {
      // A gentle handshake pulse; both hands remain joined at the center.
      arm.current.rotation.z = Math.sin(t * 4.2) * 0.035;
    }
  });

  return (
    <group ref={group} position={[x, -0.1, 0]}>
      {/* Body */}
      <RoundedBox args={[0.92, 1.22, 0.48]} radius={0.22} smoothness={5}
        position={[0, -0.66, 0]}>
        <meshStandardMaterial color={shirtColor} roughness={0.72} />
      </RoundedBox>
      {/* Neck and head */}
      <Capsule position={[0, 0.12, 0]} radius={0.12} length={0.22} color="#efc7a8" />
      <mesh position={[0, 0.62, 0]}>
        <sphereGeometry args={[0.43, 32, 32]} />
        <meshStandardMaterial color="#f1c9aa" roughness={0.72} />
      </mesh>
      {/* Hair cap and hair tufts */}
      <mesh position={[0, 0.87, -0.015]} scale={[1.02, 0.55, 0.98]}>
        <sphereGeometry args={[0.42, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color={INK} roughness={0.9} />
      </mesh>
      {[-0.22, -0.04, 0.14, 0.29].map((n, i) => (
        <mesh key={i} position={[n, 0.9 + (i % 2) * 0.04, 0.22]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color={INK} roughness={0.9} />
        </mesh>
      ))}
      {/* Face: eyes, nose and smile */}
      <mesh position={[-0.14, 0.65, 0.375]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[0.14, 0.65, 0.375]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[0, 0.52, 0.405]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshStandardMaterial color="#d99e83" />
      </mesh>
      <mesh position={[0, 0.43, 0.39]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.105, 0.018, 8, 20, Math.PI]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      {/* Back arm */}
      <Capsule
        position={[-direction * 0.5, -0.58, -0.02]}
        rotation={[0, 0, direction * -0.35]}
        radius={0.13}
        length={0.62}
        color="#efc7a8"
      />
      {/* Reaching arm and hand */}
      <group ref={arm} position={[direction * 0.28, -0.34, 0.23]}>
        <Capsule
          position={[direction * 0.47, 0.06, 0]}
          rotation={[0, 0, direction * -0.58]}
          radius={0.145}
          length={0.72}
          color="#efc7a8"
        />
        <mesh position={[direction * 0.83, 0.28, 0.015]} rotation={[0, 0, direction * 0.25]}>
          <sphereGeometry args={[0.18, 20, 20]} />
          <meshStandardMaterial color="#efc7a8" roughness={0.72} />
        </mesh>
        {/* fingers curling around the other hand */}
        {[-0.09, -0.025, 0.04, 0.105].map((n, i) => (
          <Capsule
            key={i}
            position={[direction * (0.91 + (i % 2) * 0.015), 0.22 + n, 0.08]}
            rotation={[0, 0, direction * (0.7 + i * 0.06)]}
            radius={0.035}
            length={0.16}
            color="#e9b99a"
          />
        ))}
      </group>
      {/* Shirt collar */}
      <mesh position={[0, -0.06, 0.25]} rotation={[0.2, 0, 0]}>
        <torusGeometry args={[0.18, 0.035, 8, 32, Math.PI]} />
        <meshStandardMaterial color={WHITE} />
      </mesh>
    </group>
  );
}

function FloatingDocument({ position, rotation = [0, 0, 0] }: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = rotation[2] + Math.sin(clock.getElapsedTime() * 2.1 + position[0]) * 0.09;
  });
  return (
    <group ref={ref} position={position} rotation={rotation}>
      <RoundedBox args={[0.48, 0.62, 0.055]} radius={0.035} smoothness={4}>
        <meshStandardMaterial color={WHITE} />
      </RoundedBox>
      {[0.16, 0.04, -0.08].map((y, i) => (
        <mesh key={i} position={[-0.02, y, 0.034]}>
          <boxGeometry args={[0.29 - i * 0.035, 0.025, 0.012]} />
          <meshStandardMaterial color={i === 0 ? BLUE : INK} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingChart({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = Math.sin(clock.getElapsedTime() * 1.7) * 0.07;
  });
  return (
    <group ref={ref} position={position}>
      <RoundedBox args={[0.86, 0.57, 0.06]} radius={0.025} smoothness={4}>
        <meshStandardMaterial color={WHITE} />
      </RoundedBox>
      <mesh position={[-0.29, -0.17, 0.04]}>
        <boxGeometry args={[0.025, 0.25, 0.02]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[0, -0.29, 0.04]}>
        <boxGeometry args={[0.62, 0.025, 0.02]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      <mesh position={[0.02, -0.01, 0.07]}>
        <tubeGeometry args={[new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.28, -0.11, 0),
          new THREE.Vector3(-0.13, 0.04, 0),
          new THREE.Vector3(0.02, -0.04, 0),
          new THREE.Vector3(0.17, 0.14, 0),
          new THREE.Vector3(0.3, 0.08, 0),
        ]), 24, 0.018, 8, false]} />
        <meshStandardMaterial color={BLUE} />
      </mesh>
    </group>
  );
}

function FloatingEnvelope({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 2.3) * 0.18;
  });
  return (
    <group ref={ref} position={position}>
      <RoundedBox args={[0.5, 0.32, 0.045]} radius={0.025} smoothness={4}>
        <meshStandardMaterial color={WHITE} />
      </RoundedBox>
      <mesh position={[0, 0.015, 0.03]}>
        <shapeGeometry args={[(() => {
          const s = new THREE.Shape();
          s.moveTo(-0.23, 0.12); s.lineTo(0, -0.035); s.lineTo(0.23, 0.12);
          return s;
        })()]} />
        <meshStandardMaterial color={BLUE} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function FloatingPencil({ position, rotation }: {
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = rotation[2] + Math.sin(clock.getElapsedTime() * 3) * 0.12;
  });
  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <cylinderGeometry args={[0.045, 0.045, 0.62, 12]} />
        <meshStandardMaterial color={BLUE} roughness={0.45} />
      </mesh>
      <mesh position={[0, -0.34, 0]}>
        <coneGeometry args={[0.045, 0.13, 12]} />
        <meshStandardMaterial color="#eac6a5" />
      </mesh>
      <mesh position={[0, 0.33, 0]}>
        <cylinderGeometry args={[0.047, 0.047, 0.08, 12]} />
        <meshStandardMaterial color={INK} />
      </mesh>
    </group>
  );
}

function OrbitDecorations() {
  const ring = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ring.current) ring.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.25) * 0.04;
  });
  return (
    <group ref={ring}>
      <mesh rotation={[0, 0, 0.12]}>
        <torusGeometry args={[2.72, 0.012, 8, 120]} />
        <meshStandardMaterial color={BLUE} />
      </mesh>
      <mesh rotation={[0, 0, -0.35]}>
        <torusGeometry args={[2.43, 0.009, 8, 120, Math.PI * 1.45]} />
        <meshStandardMaterial color={INK} />
      </mesh>
      {[
        [-2.65, 0.55, 0], [2.55, 0.62, 0], [-2.2, -1.5, 0], [2.15, -1.55, 0],
        [-0.2, 2.6, 0], [0.65, -2.55, 0],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color={i % 2 ? BLUE : INK} />
        </mesh>
      ))}
    </group>
  );
}

function LoadingScene() {
  return (
    <>
      <color attach="background" args={["#ffffff"]} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 6, 7]} intensity={2.1} />
      <directionalLight position={[-5, 2, 3]} intensity={0.7} color="#c9c8ff" />
      <OrbitDecorations />
      <Person side="left" shirtColor={BLUE} />
      <Person side="right" shirtColor={WHITE} />
      <Float speed={2.2} rotationIntensity={0.14} floatIntensity={0.2}>
        <FloatingDocument position={[-1.55, 1.45, 0.25]} rotation={[0, 0, -0.38]} />
      </Float>
      <Float speed={2.7} rotationIntensity={0.16} floatIntensity={0.22}>
        <FloatingDocument position={[1.6, 1.55, -0.1]} rotation={[0, 0, 0.28]} />
      </Float>
      <Float speed={2.4} rotationIntensity={0.16} floatIntensity={0.2}>
        <FloatingChart position={[1.9, -1.05, 0.3]} />
      </Float>
      <Float speed={2.8} rotationIntensity={0.2} floatIntensity={0.25}>
        <FloatingEnvelope position={[-1.85, -1.3, 0.2]} />
      </Float>
      <Float speed={3.1} rotationIntensity={0.18} floatIntensity={0.2}>
        <FloatingPencil position={[-2.1, 0.65, 0.2]} rotation={[0, 0, -0.42]} />
      </Float>
      <Float speed={2.5} rotationIntensity={0.18} floatIntensity={0.2}>
        <FloatingPencil position={[2.1, -1.8, 0.1]} rotation={[0, 0, 0.3]} />
      </Float>
    </>
  );
}

export default function HandshakeLoader({
  loading = true,
  label = "Please wait...",
  allowOrbit = false,
}: LoaderProps) {
  if (!loading) return null;

  return (
    <div className="handshake-loader" role="status" aria-live="polite" aria-label={label}>
      <style>{`
        .handshake-loader {
          position: fixed; inset: 0; z-index: 9999;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          overflow: hidden; background: #fff; color: ${INK};
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .handshake-loader__scene {
          width: min(94vw, 900px); height: min(76vh, 650px); min-height: 340px;
        }
        .handshake-loader__caption {
          margin-top: -10px; display: flex; align-items: center; gap: 10px;
          color: ${INK}; font-size: 14px; font-weight: 600; letter-spacing: .02em;
        }
        .handshake-loader__dots { display: inline-flex; gap: 4px; }
        .handshake-loader__dots i {
          width: 5px; height: 5px; border-radius: 50%; background: ${BLUE};
          animation: handshake-dot 1.1s infinite ease-in-out;
        }
        .handshake-loader__dots i:nth-child(2) { animation-delay: .15s; }
        .handshake-loader__dots i:nth-child(3) { animation-delay: .3s; }
        @keyframes handshake-dot {
          0%, 60%, 100% { transform: translateY(0); opacity: .45; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .handshake-loader__dots i { animation: none; }
        }
      `}</style>
      <div className="handshake-loader__scene">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 8.5], fov: 36 }}
          gl={{ antialias: true, alpha: false }}
        >
          <Suspense fallback={<Html center><span>Loading scene…</span></Html>}>
            <LoadingScene />
          </Suspense>
          {allowOrbit && <OrbitControls enablePan={false} minDistance={6} maxDistance={11} />}
        </Canvas>
      </div>
      <div className="handshake-loader__caption">
        <span>{label}</span>
        <span className="handshake-loader__dots" aria-hidden="true"><i /><i /><i /></span>
      </div>
    </div>
  );
}
