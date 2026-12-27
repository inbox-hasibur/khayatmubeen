"use client";

import React, { useEffect, useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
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
  step1: { pos: [1.3, 0.45, 4.15], target: [0, -0.1, 0] },
  step2: { pos: [0.22, 1.08, 1.38], target: [0, 0.96, 0.16] }, // Collar & placket dolly zoom
  step3: { pos: [0.18, 0.48, 0.86], target: [0.06, 0.44, 0.24] }, // Fabric weave macro zoom
  step4: { pos: [0, 0.1, 4.55], target: [0, -0.1, 0] }, // Measurement blueprint view
  front: { pos: [0, 0.25, 4.1], target: [0, -0.1, 0] },
  back: { pos: [0, 0.25, -4.1], target: [0, -0.1, 0] },
  side: { pos: [4.0, 0.25, 0.1], target: [0, -0.1, 0] },
};

function CameraRig({ cameraPreset }: { cameraPreset: CameraPreset }) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const targetPos = useRef(new THREE.Vector3(...PRESET_MAP.step1.pos));
  const targetLook = useRef(new THREE.Vector3(...PRESET_MAP.step1.target));
  const isAnimating = useRef(true);

  useEffect(() => {
    const preset = PRESET_MAP[cameraPreset] ?? PRESET_MAP.step1;
    targetPos.current.set(...preset.pos);
    targetLook.current.set(...preset.target);
    isAnimating.current = true;
  }, [cameraPreset]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 3.6);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current.target.lerp(targetLook.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPos.current) < 0.015 &&
      controlsRef.current.target.distanceTo(targetLook.current) < 0.015
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      minDistance={0.62}
      maxDistance={6.2}
      minPolarAngle={0.2}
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
        <div className="flex h-full w-full flex-col items-center justify-center bg-charcoal p-8 text-center text-sand">
          <img
            src="/images/hero-studio-3d.jpg"
            alt="Mobin 3D Bespoke Preview"
            className="mb-6 max-h-[60%] rounded-lg object-contain opacity-90"
          />
          <p className="text-sm text-gold">
            Interactive 3D viewport requires WebGL. You can still configure your bespoke Thobe and order directly.
          </p>
        </div>
      }
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: PRESET_MAP.step1.pos, fov: 36, near: 0.1, far: 50 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.06,
        }}
        className="h-full w-full touch-none"
      >
        <color attach="background" args={["#111110"]} />
        <fog attach="fog" args={["#111110", 8, 18]} />

        {/* Museum-grade Studio Three-Point + Grazing Fabric Lighting */}
        <ambientLight intensity={0.48} color="#FAF6EF" />
        <hemisphereLight args={["#FFF8EE", "#24201C", 0.52]} />

        {/* Key Light */}
        <directionalLight
          position={[3.4, 4.5, 3.8]}
          intensity={activeStep === 3 ? 2.1 : 1.55}
          color="#FFF7EA"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />

        {/* Cool Opposite Rim Light defining silhouette */}
        <directionalLight position={[-3.5, 2.8, -2.5]} intensity={0.95} color="#DCE6F5" />

        {/* Warm Brushed-Gold Back Rim */}
        <pointLight position={[0, 1.4, -2.4]} intensity={1.1} color="#C5A059" distance={8} />

        {/* Grazing Macro Fabric Inspection Light (activates sharply on Step 3) */}
        <pointLight
          position={[0.65, 0.72, 0.65]}
          intensity={activeStep === 3 ? 1.5 : 0.25}
          color="#FFF3DF"
          distance={3.5}
        />

        <Suspense fallback={null}>
          <ThobeModel config={config} activeStep={activeStep} autoSpin={autoSpin} />
          <ContactShadows
            position={[0, -1.755, 0]}
            opacity={0.55}
            scale={3.6}
            blur={2.1}
            far={2.8}
          />
        </Suspense>

        <CameraRig cameraPreset={cameraPreset} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
