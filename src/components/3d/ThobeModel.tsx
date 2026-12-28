"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { CustomBuildConfig } from "@/store/useStore";
import { FABRICS, REGIONAL_CUTS, ButtonMaterial } from "@/lib/catalog";
import { getEmbroideryTexture, getFabricBumpTexture } from "./fabricTextures";

interface ThobeModelProps {
  config: CustomBuildConfig;
  activeStep: number;
  autoSpin: boolean;
}

function getButtonProps(mat: ButtonMaterial, fallbackColor: string) {
  switch (mat) {
    case "pearl":
      return { color: "#F6F3EB", roughness: 0.14, metalness: 0.18 };
    case "matte-black":
      return { color: "#161616", roughness: 0.68, metalness: 0.1 };
    case "gold-rimmed":
      return { color: "#C5A059", roughness: 0.22, metalness: 0.9 };
    case "brushed-silver":
      return { color: "#C4C9D0", roughness: 0.24, metalness: 0.92 };
    case "hidden-snap":
    default:
      return { color: fallbackColor, roughness: 0.65, metalness: 0.05 };
  }
}

/**
 * Generates an anatomically sculpted Gulf Dishdasha / Thobe body geometry
 * with realistic vertical gravity pleats, tailored shoulders, and optional Emirati fluid flare.
 */
function buildThobeTorsoGeometry(emiratiFlow: boolean): THREE.BufferGeometry {
  const heightSegs = 64;
  const radialSegs = 80;
  const yBottom = -1.65;
  const yTop = 1.24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const y = THREE.MathUtils.lerp(yBottom, yTop, v);

    let rx = 0.43;
    let rz = 0.27;
    const flare = emiratiFlow ? 0.5 : 0.455;

    if (v < 0.62) {
      const t = v / 0.62;
      rx = THREE.MathUtils.lerp(flare, 0.342, Math.pow(t, 0.82));
      rz = THREE.MathUtils.lerp(emiratiFlow ? 0.305 : 0.285, 0.215, Math.pow(t, 0.82));
    } else if (v < 0.88) {
      const t = (v - 0.62) / 0.26;
      rx = THREE.MathUtils.lerp(0.342, 0.452, Math.sin(t * Math.PI * 0.5));
      rz = THREE.MathUtils.lerp(0.215, 0.228, Math.sin(t * Math.PI * 0.5));
    } else {
      const t = (v - 0.88) / 0.12;
      rx = THREE.MathUtils.lerp(0.452, 0.172, Math.pow(t, 1.12));
      rz = THREE.MathUtils.lerp(0.228, 0.144, Math.pow(t, 1.04));
    }

    // Natural gravity drape folds strongest near hem, crisp over chest
    const drapeAmp = Math.max(0, 1 - v * 1.38) * (emiratiFlow ? 0.036 : 0.028);

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = u * Math.PI * 2;
      const fold =
        Math.sin(theta * 6 + 0.15) * drapeAmp * 0.65 +
        Math.cos(theta * 11 + 0.8) * drapeAmp * 0.24 +
        Math.sin(theta * 17) * drapeAmp * 0.11;

      const frontBulge =
        v > 0.58 && v < 0.92 && Math.cos(theta) > 0
          ? Math.sin(((v - 0.58) / 0.34) * Math.PI) * Math.cos(theta) * 0.028
          : 0;

      const backBlade =
        v > 0.68 && v < 0.93 && Math.cos(theta) < 0
          ? Math.sin(((v - 0.68) / 0.25) * Math.PI) * Math.abs(Math.cos(theta)) * 0.016
          : 0;

      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const squaring = v > 0.72 && v < 0.94 ? 1 + 0.048 * Math.pow(Math.abs(sinT), 2) : 1;

      const x = sinT * (rx * squaring + fold);
      const z = cosT * (rz + fold * 0.62) + frontBulge - backBlade;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const row = radialSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * row + ix;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function buildSleeveGeometry(side: 1 | -1, isFittedCuff: boolean): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.34, 0.96, -0.01),
    new THREE.Vector3(side * 0.51, 0.68, 0.025),
    new THREE.Vector3(side * 0.57, 0.22, 0.055),
    new THREE.Vector3(side * 0.59, -0.22, 0.095),
  ]);

  const tubularSegs = 34;
  const radialSegs = 32;
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    const baseR = isFittedCuff
      ? THREE.MathUtils.lerp(0.145, 0.072, Math.pow(t, 0.88))
      : THREE.MathUtils.lerp(0.145, 0.098, Math.pow(t, 0.88));

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      // Subtle realistic elbow crease ripples
      const ripple = Math.sin(t * Math.PI * 6 + theta * 2) * 0.005 * Math.sin(t * Math.PI);
      const r = baseR + ripple;
      const vx = p.x + (Math.cos(theta) * N.x + Math.sin(theta) * B.x) * r;
      const vy = p.y + (Math.cos(theta) * N.y + Math.sin(theta) * B.y) * r;
      const vz = p.z + (Math.cos(theta) * N.z + Math.sin(theta) * B.z) * r;
      positions.push(vx, vy, vz);
      uvs.push(u, t);
    }
  }

  const row = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, d, b);
      indices.push(a, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

export default function ThobeModel({ config, activeStep, autoSpin }: ThobeModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const cut = useMemo(
    () => REGIONAL_CUTS.find((c) => c.id === config.cutId) ?? REGIONAL_CUTS[0],
    [config.cutId]
  );

  const fabric = useMemo(
    () => FABRICS.find((f) => f.id === config.fabricId) ?? FABRICS[0],
    [config.fabricId]
  );

  const isFittedCuff =
    config.cuffStyle === "saudi-barrel" ||
    config.cuffStyle === "qatari-tailored" ||
    config.cuffStyle === "contrast-piped";

  const emiratiFlow = config.lowerDrapeStyle === "emirati-flow";

  const torsoGeom = useMemo(() => buildThobeTorsoGeometry(emiratiFlow), [emiratiFlow]);
  const leftSleeveGeom = useMemo(
    () => buildSleeveGeometry(-1, isFittedCuff),
    [isFittedCuff]
  );
  const rightSleeveGeom = useMemo(
    () => buildSleeveGeometry(1, isFittedCuff),
    [isFittedCuff]
  );

  const bumpMap = useMemo(() => getFabricBumpTexture(fabric.weave), [fabric.weave]);
  const embroideryMap = useMemo(
    () => getEmbroideryTexture(config.colorHex, config.embroideryColor),
    [config.colorHex, config.embroideryColor]
  );

  const buttonProps = useMemo(
    () => getButtonProps(config.buttonMaterial, config.colorHex),
    [config.buttonMaterial, config.colorHex]
  );

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (autoSpin && activeStep === 1) {
        groupRef.current.rotation.y += delta * 0.3;
      } else {
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.014;
      }
    }
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.15 + Math.sin(state.clock.elapsedTime * 2) * 0.25;
    }
  });

  const mainFabricMatProps = {
    color: config.colorHex,
    roughness: fabric.roughness,
    metalness: fabric.metalness,
    sheen: Math.max(0.28, fabric.sheen),
    sheenRoughness: 0.58,
    sheenColor: new THREE.Color("#fffdf6"),
    bumpMap,
    bumpScale: activeStep === 3 ? fabric.bumpScale * 2.4 : fabric.bumpScale * 1.15,
    side: THREE.DoubleSide as THREE.Side,
  };

  const isOmani = config.collarStyle === "omani-round-embroidered";
  const isEmirati = config.collarStyle === "emirati-collarless";
  const isSaudi = config.collarStyle === "saudi-mandarin-double";
  const isShirtCollar =
    config.collarStyle === "qatari-folded-shirt" ||
    config.collarStyle === "kuwaiti-shirt-collar";
  const isKuwaitiContrast = config.collarStyle === "kuwaiti-contrast-piped";
  const isKuwaitiClassic = config.collarStyle === "kuwaiti-mandarin";
  const isBahraini =
    config.collarStyle === "bahraini-notched" || config.collarGapShape !== "none";

  const showMeasurementOverlay = activeStep === 4;
  const u = config.unit;

  // Render 1 or 2 collar buttons cleanly
  const renderCollarButtons = (yCenter: number, zFront: number, forceColor?: string) => {
    if (config.collarButtonCount === 0) return null;
    const col = forceColor ?? buttonProps.color;
    if (config.collarButtonCount === 1) {
      return (
        <mesh position={[0, yCenter, zFront]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.011, 20]} />
          <meshStandardMaterial
            color={col}
            roughness={buttonProps.roughness}
            metalness={buttonProps.metalness}
          />
        </mesh>
      );
    }
    return (
      <>
        <mesh position={[0, yCenter + 0.02, zFront - 0.002]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.0105, 0.0105, 0.012, 20]} />
          <meshStandardMaterial
            color={col}
            roughness={buttonProps.roughness}
            metalness={buttonProps.metalness}
          />
        </mesh>
        <mesh position={[0, yCenter - 0.02, zFront + 0.003]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.0105, 0.0105, 0.012, 20]} />
          <meshStandardMaterial
            color={col}
            roughness={buttonProps.roughness}
            metalness={buttonProps.metalness}
          />
        </mesh>
      </>
    );
  };

  return (
    <group position={[0, -0.05, 0]}>
      <group ref={groupRef}>
        {/* Torso Shell */}
        <mesh geometry={torsoGeom} castShadow receiveShadow>
          <meshPhysicalMaterial {...mainFabricMatProps} />
        </mesh>

        {/* Left & Right Tailored Sleeves */}
        <mesh geometry={leftSleeveGeom} castShadow receiveShadow>
          <meshPhysicalMaterial {...mainFabricMatProps} />
        </mesh>
        <mesh geometry={rightSleeveGeom} castShadow receiveShadow>
          <meshPhysicalMaterial {...mainFabricMatProps} />
        </mesh>

        {/* Realistic Subtle Bottom Hem Stitching Rim */}
        <mesh position={[0, -1.615, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.0, emiratiFlow ? 0.61 : 0.625, 1]}>
          <torusGeometry args={[emiratiFlow ? 0.495 : 0.452, 0.0045, 10, 80]} />
          <meshStandardMaterial color={config.trimColor} roughness={0.78} transparent opacity={0.35} />
        </mesh>

        {/* Realistic Dark Inner Neck Cavity & Sculpted Collar Backing */}
        <mesh position={[0, 1.19, 0]} castShadow>
          <cylinderGeometry args={[0.145, 0.16, 0.17, 36]} />
          <meshStandardMaterial color="#171615" roughness={0.92} metalness={0.04} />
        </mesh>
        <mesh position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.138, 0.172, 48]} />
          <meshStandardMaterial color="#23211F" roughness={0.85} side={THREE.DoubleSide} />
        </mesh>

        {/* Crisp Tailored Shoulder Yoke Seam (left & right subtle top ridges) */}
        {([-1, 1] as const).map((side) => (
          <mesh
            key={`seam-${side}`}
            position={[side * 0.29, 1.115, 0.0]}
            rotation={[0, 0, side * -0.49]}
          >
            <boxGeometry args={[0.28, 0.0045, 0.008]} />
            <meshStandardMaterial color={config.colorHex} roughness={0.75} transparent opacity={0.8} />
          </mesh>
        ))}

        {/* ============================================================
            COLLAR ARCHITECTURE (SENSITIVE GCC DIFFERENCES)
            ============================================================ */}

        {/* 1. OMANI COLLARLESS EMBROIDERED ROUND NECKLINE */}
        {isOmani && (
          <group position={[0, 1.245, 0.004]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.9, 1]}>
              <torusGeometry args={[0.166, 0.016, 16, 56]} />
              <meshStandardMaterial
                color={config.embroideryColor}
                roughness={0.58}
                metalness={0.18}
              />
            </mesh>
            <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 0.88, 1]}>
              <torusGeometry args={[0.16, 0.005, 12, 56]} />
              <meshStandardMaterial color="#E9E2D2" roughness={0.7} />
            </mesh>
          </group>
        )}

        {/* 2. EMIRATI COLLARLESS MINIMAL ROUND NECKLINE */}
        {isEmirati && (
          <mesh position={[0, 1.242, 0.004]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.9, 1]}>
            <torusGeometry args={[0.166, 0.0085, 12, 56]} />
            <meshStandardMaterial color={config.trimColor} roughness={0.65} />
          </mesh>
        )}

        {/* 3. SAUDI STRUCTURED MANDARIN COLLAR (1 or 2 vertical buttons) */}
        {isSaudi && (
          <group position={[0, 1.28, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.112, 56, 1, true]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[0, 0.056, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.158, 0.005, 12, 56]} />
              <meshStandardMaterial color={config.colorHex} roughness={0.5} />
            </mesh>
            {renderCollarButtons(0, 0.168)}
          </group>
        )}

        {/* 4. QATARI & KUWAITI GOVERNMENT STANDARD: TALL STIFF FOLDED SHIRT COLLAR */}
        {isShirtCollar && (
          <group position={[0, 1.286, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.156, 0.172, 0.126, 56, 1, true]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Outer folded collar wrap */}
            <mesh position={[0, 0.01, -0.006]} castShadow>
              <cylinderGeometry args={[0.178, 0.19, 0.088, 56, 1, true, 0.35, Math.PI * 2 - 0.7]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Sharp folded pointed collar tips */}
            <mesh
              position={[-0.082, -0.015, 0.174]}
              rotation={[0.25, -0.35, 0.24]}
              castShadow
            >
              <boxGeometry args={[0.118, 0.108, 0.01]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh
              position={[0.082, -0.015, 0.174]}
              rotation={[0.25, 0.35, -0.24]}
              castShadow
            >
              <boxGeometry args={[0.118, 0.108, 0.01]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {renderCollarButtons(-0.005, 0.17)}
          </group>
        )}

        {/* 5. KUWAITI CLASSIC & CONTRAST MANDARIN COLLAR */}
        {(isKuwaitiClassic || isKuwaitiContrast) && !isBahraini && (
          <group position={[0, 1.275, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.102, 56, 1, true]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {isKuwaitiContrast && (
              <mesh position={[0, 0.052, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.158, 0.0065, 12, 56]} />
                <meshStandardMaterial color={config.trimColor} roughness={0.62} />
              </mesh>
            )}
            {renderCollarButtons(0.002, 0.168, isKuwaitiContrast ? config.trimColor : undefined)}
          </group>
        )}

        {/* 6. ABBOODI / BAHRAINI: OPEN CENTER COLLAR GAP (V-SHAPE OR SHARP BOX!) */}
        {isBahraini && !isOmani && !isEmirati && !isShirtCollar && (
          <group position={[0, 1.272, 0]}>
            {config.collarGapShape === "sharp-box" ? (
              /* Sharp Box (Square) Open Center Collar Gap */
              <>
                <mesh castShadow rotation={[0, 0.24, 0]}>
                  <cylinderGeometry
                    args={[0.158, 0.172, 0.095, 56, 1, true, 0.24, Math.PI * 2 - 0.48]}
                  />
                  <meshPhysicalMaterial {...mainFabricMatProps} />
                </mesh>
                {/* Crisp squared vertical finished front edges defining the box opening */}
                <mesh position={[-0.038, 0, 0.158]} rotation={[0, -0.2, 0]}>
                  <boxGeometry args={[0.008, 0.095, 0.012]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.68} />
                </mesh>
                <mesh position={[0.038, 0, 0.158]} rotation={[0, 0.2, 0]}>
                  <boxGeometry args={[0.008, 0.095, 0.012]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.68} />
                </mesh>
                {/* Horizontal finished base seam of the sharp box gap */}
                <mesh position={[0, -0.044, 0.164]}>
                  <boxGeometry args={[0.082, 0.007, 0.012]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.68} />
                </mesh>
              </>
            ) : (
              /* Classic V-Notch Open Center Collar Gap */
              <>
                <mesh castShadow rotation={[0, 0.14, 0]}>
                  <cylinderGeometry
                    args={[0.158, 0.172, 0.09, 56, 1, true, 0.14, Math.PI * 2 - 0.28]}
                  />
                  <meshPhysicalMaterial {...mainFabricMatProps} />
                </mesh>
                {/* Angled V-shaped open front edges */}
                <mesh position={[-0.025, 0.002, 0.162]} rotation={[0, -0.18, 0.28]}>
                  <boxGeometry args={[0.007, 0.092, 0.01]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.65} />
                </mesh>
                <mesh position={[0.025, 0.002, 0.162]} rotation={[0, 0.18, -0.28]}>
                  <boxGeometry args={[0.007, 0.092, 0.01]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.65} />
                </mesh>
              </>
            )}
          </group>
        )}

        {/* ============================================================
            PLACKET, CHEST DETAILS, TASSELS & YOKES
            ============================================================ */}

        {/* Omani Embroidered Placket + Side Furakha Tassel */}
        {config.placketStyle === "omani-embroidered" && (
          <group>
            <mesh position={[0, 0.87, 0.24]} rotation={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.095, 0.68, 0.012]} />
              <meshStandardMaterial
                map={embroideryMap}
                roughness={0.58}
                metalness={0.12}
              />
            </mesh>
            <mesh position={[0, 0.53, 0.214]} rotation={[-0.05, 0, 0]}>
              <boxGeometry args={[0.095, 0.018, 0.015]} />
              <meshStandardMaterial color={config.embroideryColor} roughness={0.55} />
            </mesh>
            <group position={[-0.1, 1.18, 0.185]}>
              <mesh position={[0.015, -0.05, 0.025]} rotation={[0.25, 0, -0.18]}>
                <cylinderGeometry args={[0.008, 0.008, 0.14, 12]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.75} />
              </mesh>
              <mesh position={[0.0, -0.12, 0.045]}>
                <sphereGeometry args={[0.02, 16, 16]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.7} />
              </mesh>
              <mesh position={[-0.004, -0.2, 0.054]} rotation={[0.1, 0, -0.04]} castShadow>
                <coneGeometry args={[0.036, 0.15, 20]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.78} />
              </mesh>
            </group>
          </group>
        )}

        {/* Emirati Long Central Braided Tarboosh Tassel */}
        {config.placketStyle === "emirati-minimal" && (
          <group>
            <mesh position={[0, 0.9, 0.238]} rotation={[-0.075, 0, 0]}>
              <boxGeometry args={[0.048, 0.62, 0.008]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[0, 1.0, 0.244]} rotation={[-0.08, 0, 0]} castShadow>
              <cylinderGeometry args={[0.01, 0.012, 0.44, 16]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.72} />
            </mesh>
            <mesh position={[0, 0.77, 0.244]}>
              <cylinderGeometry args={[0.016, 0.014, 0.11, 16]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.68} />
            </mesh>
            <mesh position={[0, 0.49, 0.234]} rotation={[0.02, 0, 0]} castShadow>
              <cylinderGeometry args={[0.008, 0.01, 0.46, 16]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.23, 0.23]} castShadow>
              <coneGeometry args={[0.028, 0.12, 18]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.8} />
            </mesh>
          </group>
        )}

        {/* Saudi Placket with Dual Horizontal Chest Straps & Square Studs */}
        {config.placketStyle === "saudi-strapped" && (
          <group>
            <mesh position={[0, 0.87, 0.24]} rotation={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.088, 0.68, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[-0.025, 0.99, 0.254]} rotation={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.14, 0.032, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[-0.075, 0.99, 0.262]}>
              <boxGeometry args={[0.02, 0.02, 0.01]} />
              <meshStandardMaterial color="#2C3035" metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh position={[-0.025, 0.91, 0.248]} rotation={[-0.06, 0, 0]} castShadow>
              <boxGeometry args={[0.14, 0.032, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[-0.075, 0.91, 0.256]}>
              <boxGeometry args={[0.02, 0.02, 0.01]} />
              <meshStandardMaterial color="#2C3035" metalness={0.88} roughness={0.18} />
            </mesh>
          </group>
        )}

        {/* Qatari Long Concealed Placket with Sharp Pointed Tip */}
        {config.placketStyle === "qatari-pointed" && (
          <group>
            <mesh position={[0, 0.84, 0.24]} rotation={[-0.07, 0, 0]} castShadow>
              <boxGeometry args={[0.074, 0.74, 0.014]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[0, 0.445, 0.214]} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
              <boxGeometry args={[0.052, 0.014, 0.052]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
          </group>
        )}

        {/* Kuwaiti Classic Wide Concealed Placket */}
        {config.placketStyle === "kuwaiti-concealed" && (
          <mesh position={[0, 0.87, 0.24]} rotation={[-0.075, 0, 0]} castShadow>
            <boxGeometry args={[0.105, 0.68, 0.014]} />
            <meshPhysicalMaterial {...mainFabricMatProps} />
          </mesh>
        )}

        {/* Kuwaiti Contrast Trim Placket + Exposed Buttons + Bar-Tack */}
        {config.placketStyle === "kuwaiti-exposed-buttons" && (
          <group>
            <mesh position={[0, 0.86, 0.24]} rotation={[-0.075, 0, 0]} castShadow>
              <boxGeometry args={[0.088, 0.68, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {[1.07, 0.93, 0.79].map((by, idx) => (
              <mesh
                key={idx}
                position={[0, by, 0.248 - idx * 0.008]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.012, 0.012, 0.012, 20]} />
                <meshStandardMaterial color={config.trimColor} roughness={0.5} metalness={0.12} />
              </mesh>
            ))}
            <mesh position={[0, 0.56, 0.222]}>
              <boxGeometry args={[0.088, 0.012, 0.016]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.55} />
            </mesh>
          </group>
        )}

        {/* Bahraini / Abboodi Chevron V-Yoke + 3 Minimal Small Buttons */}
        {config.placketStyle === "bahraini-slim-buttons" && (
          <group>
            <mesh position={[0, 0.88, 0.238]} rotation={[-0.075, 0, 0]}>
              <boxGeometry args={[0.056, 0.64, 0.01]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[-0.17, 1.0, 0.227]} rotation={[0.08, -0.18, 0.56]}>
              <boxGeometry args={[0.38, 0.006, 0.006]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.75} />
            </mesh>
            <mesh position={[0.17, 1.0, 0.227]} rotation={[0.08, 0.18, -0.56]}>
              <boxGeometry args={[0.38, 0.006, 0.006]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.75} />
            </mesh>
            {[1.1, 0.96, 0.82].map((by, idx) => (
              <mesh
                key={idx}
                position={[0, by, 0.246 - idx * 0.008]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.009, 0.009, 0.01, 16]} />
                <meshStandardMaterial
                  color={buttonProps.color}
                  roughness={buttonProps.roughness}
                  metalness={buttonProps.metalness}
                />
              </mesh>
            ))}
          </group>
        )}

        {/* Optional Left Chest Pocket */}
        {(config.pocketStyle === "left-chest" ||
          config.pocketStyle === "chest-plus-phone") && (
          <group position={[0.19, 0.89, 0.207]} rotation={[-0.08, 0.28, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.165, 0.2, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[0, 0.095, 0.007]}>
              <boxGeometry args={[0.166, 0.025, 0.006]} />
              <meshStandardMaterial color={config.colorHex} roughness={0.55} />
            </mesh>
          </group>
        )}

        {/* Cuff Accents */}
        {(config.cuffStyle === "omani-embroidered" ||
          config.cuffStyle === "contrast-piped" ||
          isFittedCuff) && (
          <>
            {([-1, 1] as const).map((side) => (
              <group key={side} position={[side * 0.59, -0.21, 0.094]} rotation={[0.12, 0, side * -0.02]}>
                {config.cuffStyle === "omani-embroidered" && (
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.098, 0.011, 14, 36]} />
                    <meshStandardMaterial
                      color={config.embroideryColor}
                      roughness={0.6}
                      metalness={0.14}
                    />
                  </mesh>
                )}
                {config.cuffStyle === "contrast-piped" && (
                  <group>
                    <mesh position={[0, 0.055, 0]}>
                      <cylinderGeometry args={[0.077, 0.074, 0.11, 32, 1, true]} />
                      <meshPhysicalMaterial {...mainFabricMatProps} />
                    </mesh>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                      <torusGeometry args={[0.075, 0.0065, 12, 36]} />
                      <meshStandardMaterial color={config.trimColor} roughness={0.6} />
                    </mesh>
                  </group>
                )}
                {isFittedCuff && config.cuffStyle !== "contrast-piped" && (
                  <group>
                    <mesh position={[0, 0.055, 0]}>
                      <cylinderGeometry args={[0.077, 0.074, 0.115, 32, 1, true]} />
                      <meshPhysicalMaterial {...mainFabricMatProps} />
                    </mesh>
                    <mesh position={[side * 0.076, 0.05, 0.01]} rotation={[0, 0, Math.PI / 2]}>
                      <cylinderGeometry args={[0.01, 0.01, 0.012, 16]} />
                      <meshStandardMaterial
                        color={buttonProps.color}
                        metalness={buttonProps.metalness}
                        roughness={buttonProps.roughness}
                      />
                    </mesh>
                  </group>
                )}
              </group>
            ))}
          </>
        )}

        {/* ============================================================
            STEP 4: INTERACTIVE BLUEPRINT MEASUREMENT OVERLAY
            ============================================================ */}
        {showMeasurementOverlay && (
          <group>
            <mesh position={[0, 1.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.195, 0.005, 10, 64]} />
              <meshBasicMaterial color="#C5A059" transparent opacity={0.9} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.28, 1.29, 0.15]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                NECK {config.measurements.neck} {u}
              </div>
            </Html>

            <mesh position={[0, 1.11, 0.25]}>
              <boxGeometry args={[0.92, 0.006, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0, 1.15, 0.34]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                SHOULDER {config.measurements.shoulder} {u}
              </div>
            </Html>

            <mesh position={[0, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.65, 1]}>
              <torusGeometry args={[0.45, 0.006, 10, 64]} />
              <meshBasicMaterial color="#DEC082" transparent opacity={0.9} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.55, 0.78, 0.2]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                CHEST {config.measurements.chest} {u}
              </div>
            </Html>

            <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 0.68, 1]}>
              <torusGeometry args={[0.37, 0.006, 10, 64]} />
              <meshBasicMaterial color="#C5A059" transparent opacity={0.85} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[-0.5, 0.15, 0.2]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                WAIST {config.measurements.waist} {u}
              </div>
            </Html>

            <mesh position={[0.72, 0.4, 0.08]} rotation={[0.04, 0, -0.17]}>
              <boxGeometry args={[0.006, 1.24, 0.006]} />
              <meshBasicMaterial color="#DEC082" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.85, 0.28, 0.15]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                SLEEVE {config.measurements.sleeve} {u}
              </div>
            </Html>

            {/* Cuff ring callout */}
            <Html zIndexRange={[10, 0]} position={[0.75, -0.24, 0.16]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                CUFF {config.measurements.cuff} {u}
              </div>
            </Html>

            {/* Bottom hem flare callout */}
            <mesh position={[0, -1.62, 0.29]}>
              <boxGeometry args={[emiratiFlow ? 0.98 : 0.9, 0.006, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0, -1.52, 0.34]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                HEM {config.measurements.bottomWidth} {u}
              </div>
            </Html>

            <mesh position={[-0.76, -0.2, 0.05]}>
              <boxGeometry args={[0.006, 2.9, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[-0.82, -0.6, 0.12]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium tracking-wider text-gold backdrop-blur-sm">
                LENGTH {config.measurements.length} {u}
              </div>
            </Html>
          </group>
        )}
      </group>

      {/* Luxury Illuminated Pedestal */}
      <group position={[0, -1.84, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1.08, 1.15, 0.16, 64]} />
          <meshStandardMaterial color="#141414" roughness={0.35} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[1.04, 64]} />
          <meshStandardMaterial color="#1C1B19" roughness={0.55} metalness={0.2} />
        </mesh>
        <mesh ref={ringRef} position={[0, -0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.14, 0.015, 16, 96]} />
          <meshStandardMaterial
            color="#C5A059"
            emissive="#C5A059"
            emissiveIntensity={1.25}
            roughness={0.25}
            metalness={0.9}
          />
        </mesh>
        <mesh position={[0, 0.081, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.06, 0.005, 12, 96]} />
          <meshStandardMaterial color="#C5A059" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      <group visible={false} name={cut.id} />
    </group>
  );
}
