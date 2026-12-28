"use client";

import React, { useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { CustomBuildConfig } from "@/store/useStore";
import ThobeModel from "./ThobeModel";

export type CameraPreset = "step1" | "step2" | "step3" | "step4" | "front" | "back" | "side";

interface StudioSceneProps {
  config: CustomBuildConfig;
  activeStep: number;
  cameraPreset: CameraPreset;
  autoSpin: boolean;
}

const PRESET_MAP: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  step1: { pos: [0.65, 0.22, 4.45], target: [0, -0.14, 0] },
  step2: { pos: [0.16, 1.05, 1.38], target: [0, 0.94, 0.16] },
  step3: { pos: [0.14, 0.5, 0.85], target: [0.04, 0.45, 0.24] },
  step4: { pos: [0, 0.02, 5.15], target: [0, -0.12, 0] },
  front: { pos: [0, 0.18, 4.35], target: [0, -0.14, 0] },
  back: { pos: [0, 0.18, -4.35], target: [0, -0.14, 0] },
  side: { pos: [4.25, 0.18, 0.08], target: [0, -0.14, 0] },
};

function CameraRig({ cameraPreset }: { cameraPreset: CameraPreset }) {
  const { camera, size } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const targetPos = useRef(new THREE.Vector3(...PRESET_MAP.step1.pos));
  const targetLook = useRef(new THREE.Vector3(...PRESET_MAP.step1.target));
  const isAnimating = useRef(true);

  useEffect(() => {
    const preset = PRESET_MAP[cameraPreset] ?? PRESET_MAP.step1;
    // Responsive distance compensation for narrow mobile portrait viewports
    const aspect = size.width / Math.max(1, size.height);
    const mobileScale =
      cameraPreset === "step2" || cameraPreset === "step3"
        ? 1.0
        : aspect < 0.9
        ? 1.22
        : aspect < 1.25
        ? 1.08
        : 1.0;

    targetPos.current.set(
      preset.pos[0] * mobileScale,
      preset.pos[1],
      preset.pos[2] * mobileScale
    );
    targetLook.current.set(...preset.target);
    isAnimating.current = true;
  }, [cameraPreset, size.width, size.height]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    // Frame-rate independent exponential smoothing for AAA camera dolly
    const alpha = 1 - Math.exp(-5.2 * Math.min(delta, 0.05));
    camera.position.lerp(targetPos.current, alpha);
    controlsRef.current.target.lerp(targetLook.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPos.current) < 0.01 &&
      controlsRef.current.target.distanceTo(targetLook.current) < 0.01
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={0.58}
      maxDistance={7.0}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI * 0.56}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function StudioScene({
  config,
  activeStep,
  cameraPreset,
  autoSpin,
}: StudioSceneProps) {
  return (
    <WebGLErrorBoundary
      fallback={
        <div className="flex h-full w-full flex-col items-center justify-center bg-charcoal p-6 text-center text-sand">
          <img
            src="/images/hero-studio-3d.jpg"
            alt="Mobin 3D Bespoke Preview"
            className="mb-4 max-h-[65%] rounded-lg object-contain opacity-90"
          />
          <p className="text-xs text-gold">
            WebGL preview unavailable on this device. All tailoring options still work for direct orders.
          </p>
        </div>
      }
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: PRESET_MAP.step1.pos, fov: 34, near: 0.1, far: 45 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        className="h-full w-full touch-none"
      >
        <color attach="background" args={["#181716"]} />
        <fog attach="fog" args={["#181716", 8, 18]} />

        {/* Diffused Soft Neutral HDR Studio Environment (Natural Matte Cloth Look!) */}
        <Environment resolution={256} frames={1} environmentIntensity={0.42}>
          {/* Broad Overhead Soft Diffuser */}
          <Lightformer
            form="rect"
            intensity={1.15}
            color="#FAF9F6"
            scale={[8, 8, 1]}
            position={[0, 6, 1]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          {/* Soft Neutral Key Side Panel */}
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#FFFBF5"
            scale={[4, 7, 1]}
            position={[5, 1.5, 4]}
            target={[0, 0, 0]}
          />
          {/* Cool Gentle Fill */}
          <Lightformer
            form="rect"
            intensity={0.85}
            color="#EDF2F7"
            scale={[4.5, 7, 1]}
            position={[-5, 1.2, 3]}
            target={[0, 0, 0]}
          />
          {/* Subtle Warm Back Silhouette Rim */}
          <Lightformer
            form="rect"
            intensity={1.25}
            color="#E8D2A6"
            scale={[3.5, 6, 1]}
            position={[0, 1.5, -5]}
            target={[0, 0.2, 0]}
          />
          <Lightformer
            form="circle"
            intensity={0.35}
            color="#35312B"
            scale={10}
            position={[0, -3.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </Environment>

        {/* Balanced Diffused Studio Lights */}
        <ambientLight intensity={0.48} color="#FAF8F4" />
        <hemisphereLight args={["#FFFFFF", "#3B352D", 0.58]} />

        {/* Gentle Key Light */}
        <directionalLight
          position={[2.8, 4.2, 3.8]}
          intensity={activeStep === 3 ? 1.25 : 0.92}
          color="#FFFFFF"
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
          shadow-radius={4}
        />

        {/* Soft Opposite Fill Light */}
        <directionalLight position={[-3.2, 2.4, 2.0]} intensity={0.42} color="#EBF1F8" />

        {/* Grazing Macro Fabric Inspection Light (softly reveals woven fibers) */}
        <pointLight
          position={[0.62, 0.72, 0.65]}
          intensity={activeStep === 3 ? 0.68 : 0.08}
          color="#FFFDF8"
          distance={3.2}
          decay={2}
        />

        {/* Soft Pedestal Rim Spot */}
        <spotLight
          position={[0, 4.8, -1.8]}
          angle={0.48}
          penumbra={0.9}
          intensity={0.75}
          color="#DFC080"
          distance={12}
        />

        {/* Seamless Curved Photography Cyclorama Shell */}
        <mesh position={[0, -1.92, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[14, 64]} />
          <meshStandardMaterial color="#171614" roughness={0.88} metalness={0.06} />
        </mesh>

        <Suspense fallback={null}>
          <ThobeModel config={config} activeStep={activeStep} autoSpin={autoSpin} />
          <ContactShadows
            position={[0, -1.755, 0]}
            opacity={0.68}
            scale={3.4}
            blur={1.85}
            far={2.6}
          />
        </Suspense>

        <CameraRig cameraPreset={cameraPreset} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
