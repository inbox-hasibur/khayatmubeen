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
      return { color: "#F5F2EA", roughness: 0.18, metalness: 0.15 };
    case "matte-black":
      return { color: "#191919", roughness: 0.72, metalness: 0.08 };
    case "gold-rimmed":
      return { color: "#C5A059", roughness: 0.24, metalness: 0.86 };
    case "brushed-silver":
      return { color: "#B8BDC4", roughness: 0.28, metalness: 0.88 };
    case "hidden-snap":
    default:
      return { color: fallbackColor, roughness: 0.65, metalness: 0.05 };
  }
}

/**
 * Generates an anatomically sculpted Gulf Dishdasha / Thobe body geometry
 * with realistic gentle vertical drape folds and tailored torso-to-hem flare.
 */
function buildThobeTorsoGeometry(): THREE.BufferGeometry {
  const heightSegs = 48;
  const radialSegs = 64;
  const yBottom = -1.65;
  const yTop = 1.24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs; // 0 bottom -> 1 top
    const y = THREE.MathUtils.lerp(yBottom, yTop, v);

    // Base tailored silhouette radius X (width) & Z (depth)
    let rx = 0.43;
    let rz = 0.27;

    if (v < 0.62) {
      // Gently flared skirt/lower robe
      const t = v / 0.62;
      rx = THREE.MathUtils.lerp(0.455, 0.34, Math.pow(t, 0.85));
      rz = THREE.MathUtils.lerp(0.285, 0.215, Math.pow(t, 0.85));
    } else if (v < 0.88) {
      // Chest broadening cleanly up toward shoulders
      const t = (v - 0.62) / 0.26;
      rx = THREE.MathUtils.lerp(0.34, 0.455, Math.sin(t * Math.PI * 0.5));
      rz = THREE.MathUtils.lerp(0.215, 0.225, Math.sin(t * Math.PI * 0.5));
    } else {
      // Tailored shoulder slope tapering cleanly into neck opening
      const t = (v - 0.88) / 0.12;
      rx = THREE.MathUtils.lerp(0.455, 0.175, Math.pow(t, 1.15));
      rz = THREE.MathUtils.lerp(0.225, 0.145, Math.pow(t, 1.05));
    }

    // Drape amplitude strongest at hem, smooth across chest/shoulders
    const drapeAmp = Math.max(0, 1 - v * 1.45) * 0.028;

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = u * Math.PI * 2; // 0 at +Z front? We place sin(theta)=X, cos(theta)=Z
      const fold =
        Math.sin(theta * 6) * drapeAmp * 0.72 +
        Math.cos(theta * 10 + 0.6) * drapeAmp * 0.28;

      // Subtle anatomical chest rounding on front (+Z) & shoulder blades on back (-Z)
      const frontBulge =
        v > 0.6 && v < 0.92 && Math.cos(theta) > 0
          ? Math.sin(((v - 0.6) / 0.32) * Math.PI) * Math.cos(theta) * 0.025
          : 0;

      // Slightly flatten shoulder top edge across X
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);
      const squaring = v > 0.72 && v < 0.94 ? 1 + 0.045 * Math.pow(Math.abs(sinT), 2) : 1;

      const x = sinT * (rx * squaring + fold);
      const z = cosT * (rz + fold * 0.65) + frontBulge;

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

/**
 * Generates a curved tailored sleeve geometry descending naturally from the shoulder.
 */
function buildSleeveGeometry(side: 1 | -1, isFittedCuff: boolean): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.34, 0.96, -0.01),
    new THREE.Vector3(side * 0.51, 0.68, 0.025),
    new THREE.Vector3(side * 0.57, 0.22, 0.055),
    new THREE.Vector3(side * 0.59, -0.22, 0.095),
  ]);

  const tubularSegs = 28;
  const radialSegs = 28;
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Upper arm wider, tapering gently toward cuff
    const baseR = isFittedCuff
      ? THREE.MathUtils.lerp(0.145, 0.072, Math.pow(t, 0.9))
      : THREE.MathUtils.lerp(0.145, 0.095, Math.pow(t, 0.9));

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      // Subtle elbow crease ripple
      const ripple = Math.sin(t * Math.PI * 5 + theta * 2) * 0.004 * Math.sin(t * Math.PI);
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

  const torsoGeom = useMemo(() => buildThobeTorsoGeometry(), []);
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
        groupRef.current.rotation.y += delta * 0.32;
      } else {
        // Gentle breathing sway when not auto-spinning
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.015;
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
    sheen: fabric.sheen,
    sheenRoughness: 0.65,
    sheenColor: new THREE.Color("#fffdf6"),
    bumpMap,
    bumpScale: activeStep === 3 ? fabric.bumpScale * 2.1 : fabric.bumpScale,
    side: THREE.DoubleSide as THREE.Side,
  };

  const isOmani =
    config.collarStyle === "omani-round-embroidered" ||
    config.cutId === "omani-classic" ||
    config.cutId === "omani-gov";
  const isEmirati = config.cutId === "emirati" || config.collarStyle === "emirati-collarless";
  const isSaudi = config.cutId === "saudi" || config.collarStyle === "saudi-mandarin-double";
  const isQatari = config.cutId === "qatari" || config.collarStyle === "qatari-folded-shirt";
  const isKuwaitiContrast =
    config.cutId === "kuwaiti-contrast" || config.collarStyle === "kuwaiti-contrast-piped";
  const isBahraini =
    config.cutId === "bahraini-abboodi" || config.collarStyle === "bahraini-notched";

  const showMeasurementOverlay = activeStep === 4;
  const u = config.unit;

  return (
    <group position={[0, -0.05, 0]}>
      {/* Main Garment Mannequin Group */}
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

        {/* Subtle Dark Inner Neck Cavity & Sculpted Invisible Mannequin Backing */}
        <mesh position={[0, 1.18, 0]} castShadow>
          <cylinderGeometry args={[0.145, 0.16, 0.16, 32]} />
          <meshStandardMaterial color="#1A1918" roughness={0.9} metalness={0.05} />
        </mesh>

        {/* Subtle Shoulder Cap Polish */}
        <mesh position={[0, 1.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.14, 0.175, 48]} />
          <meshStandardMaterial color="#252321" roughness={0.8} side={THREE.DoubleSide} />
        </mesh>

        {/* ============================================================
            COLLAR ARCHITECTURE (ALL 7 REGIONAL GCC VARIATIONS)
            ============================================================ */}

        {/* 1. OMANI COLLARLESS EMBROIDERED ROUND NECKLINE */}
        {isOmani && (
          <group position={[0, 1.245, 0.004]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.9, 1]}>
              <torusGeometry args={[0.166, 0.016, 16, 56]} />
              <meshStandardMaterial
                color={config.embroideryColor}
                roughness={0.62}
                metalness={0.18}
              />
            </mesh>
            {/* Delicate inner cream piping contrast */}
            <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 0.88, 1]}>
              <torusGeometry args={[0.16, 0.005, 12, 56]} />
              <meshStandardMaterial color="#E9E2D2" roughness={0.7} />
            </mesh>
          </group>
        )}

        {/* 2. EMIRATI COLLARLESS MINIMAL ROUND NECKLINE */}
        {isEmirati && (
          <mesh position={[0, 1.242, 0.004]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.9, 1]}>
            <torusGeometry args={[0.166, 0.008, 12, 56]} />
            <meshStandardMaterial color={config.trimColor} roughness={0.65} />
          </mesh>
        )}

        {/* 3. SAUDI STRUCTURED MANDARIN COLLAR WITH DOUBLE VERTICAL SNAPS */}
        {isSaudi && (
          <group position={[0, 1.28, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.11, 48, 1, true]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Top collar crisp rim */}
            <mesh position={[0, 0.055, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.158, 0.005, 12, 48]} />
              <meshStandardMaterial color={config.colorHex} roughness={0.5} />
            </mesh>
            {/* Signature double vertical snap buttons */}
            <mesh position={[0, 0.018, 0.164]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.012, 16]} />
              <meshStandardMaterial color={buttonProps.color} metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.022, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.012, 16]} />
              <meshStandardMaterial color={buttonProps.color} metalness={0.85} roughness={0.22} />
            </mesh>
          </group>
        )}

        {/* 4. QATARI TALL STIFF FOLDED POINTED SHIRT COLLAR */}
        {isQatari && (
          <group position={[0, 1.285, 0]}>
            {/* Tall inner shirt stand */}
            <mesh castShadow>
              <cylinderGeometry args={[0.156, 0.172, 0.125, 48, 1, true]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Folded outer collar wrap */}
            <mesh position={[0, 0.01, -0.006]} castShadow>
              <cylinderGeometry args={[0.176, 0.188, 0.088, 48, 1, true, 0.35, Math.PI * 2 - 0.7]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Left sharp folded pointed collar flap */}
            <mesh
              position={[-0.08, -0.015, 0.172]}
              rotation={[0.25, -0.35, 0.24]}
              castShadow
            >
              <boxGeometry args={[0.115, 0.105, 0.01]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Right sharp folded pointed collar flap */}
            <mesh
              position={[0.08, -0.015, 0.172]}
              rotation={[0.25, 0.35, -0.24]}
              castShadow
            >
              <boxGeometry args={[0.115, 0.105, 0.01]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
          </group>
        )}

        {/* 5. KUWAITI CLASSIC & CONTRAST MANDARIN COLLAR */}
        {(config.cutId === "kuwaiti-classic" || isKuwaitiContrast) && (
          <group position={[0, 1.275, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.102, 48, 1, true]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Contrast piping along top edge for Kuwaiti Contrast Edition */}
            {isKuwaitiContrast && (
              <mesh position={[0, 0.052, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.158, 0.0065, 12, 56]} />
                <meshStandardMaterial color={config.trimColor} roughness={0.62} />
              </mesh>
            )}
            {/* Single collar button */}
            <mesh position={[0, 0.004, 0.166]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.01, 20]} />
              <meshStandardMaterial
                color={isKuwaitiContrast ? config.trimColor : buttonProps.color}
                roughness={buttonProps.roughness}
                metalness={buttonProps.metalness}
              />
            </mesh>
          </group>
        )}

        {/* 6. BAHRAINI / ABBOODI NARROW NOTCHED BAND COLLAR */}
        {isBahraini && (
          <group position={[0, 1.268, 0]}>
            {/* Open front arc creating authentic V-notch gap */}
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.082, 48, 1, true, 0.12, Math.PI * 2 - 0.24]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
          </group>
        )}

        {/* ============================================================
            PLACKET, CHEST DETAILS, TASSELS & YOKES
            ============================================================ */}

        {/* Omani Embroidered Placket + Side Furakha Tassel */}
        {isOmani && (
          <group>
            {/* Vertical embroidered chest strip */}
            <mesh position={[0, 0.87, 0.238]} rotation={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.095, 0.68, 0.012]} />
              <meshStandardMaterial
                map={embroideryMap}
                roughness={0.58}
                metalness={0.12}
              />
            </mesh>
            {/* Bottom embroidered cap */}
            <mesh position={[0, 0.53, 0.214]} rotation={[-0.05, 0, 0]}>
              <boxGeometry args={[0.095, 0.018, 0.015]} />
              <meshStandardMaterial color={config.embroideryColor} roughness={0.55} />
            </mesh>

            {/* Signature Omani Side Furakha Cord & Tassel (right chest) */}
            <group position={[-0.1, 1.18, 0.185]}>
              {/* Cord attaching from neckline */}
              <mesh position={[0.015, -0.05, 0.025]} rotation={[0.25, 0, -0.18]}>
                <cylinderGeometry args={[0.008, 0.008, 0.14, 12]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.75} />
              </mesh>
              {/* Knotted bead */}
              <mesh position={[0.0, -0.12, 0.045]}>
                <sphereGeometry args={[0.02, 16, 16]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.7} />
              </mesh>
              {/* Flared Furakha silk tassel skirt */}
              <mesh position={[-0.004, -0.2, 0.054]} rotation={[0.1, 0, -0.04]} castShadow>
                <coneGeometry args={[0.036, 0.15, 20]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.78} />
              </mesh>
            </group>
          </group>
        )}

        {/* Emirati Long Central Braided Tarboosh Tassel */}
        {isEmirati && (
          <group>
            {/* Subtle minimal seam placket */}
            <mesh position={[0, 0.9, 0.236]} rotation={[-0.075, 0, 0]}>
              <boxGeometry args={[0.048, 0.62, 0.008]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Braided upper cord */}
            <mesh position={[0, 1.0, 0.242]} rotation={[-0.08, 0, 0]} castShadow>
              <cylinderGeometry args={[0.01, 0.012, 0.44, 16]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.72} />
            </mesh>
            {/* Decorative woven knot */}
            <mesh position={[0, 0.77, 0.242]}>
              <cylinderGeometry args={[0.016, 0.014, 0.11, 16]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.68} />
            </mesh>
            {/* Lower flowing cord */}
            <mesh position={[0, 0.49, 0.232]} rotation={[0.02, 0, 0]} castShadow>
              <cylinderGeometry args={[0.008, 0.01, 0.46, 16]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.75} />
            </mesh>
            {/* Final tassel tuft */}
            <mesh position={[0, 0.23, 0.228]} castShadow>
              <coneGeometry args={[0.028, 0.12, 18]} />
              <meshStandardMaterial color={config.tasselColor} roughness={0.8} />
            </mesh>
          </group>
        )}

        {/* Saudi Placket with Dual Horizontal Chest Straps & Square Studs */}
        {isSaudi && (
          <group>
            <mesh position={[0, 0.87, 0.238]} rotation={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.088, 0.68, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Upper horizontal chest strap tab + metallic square stud */}
            <mesh position={[-0.025, 0.99, 0.252]} rotation={[-0.08, 0, 0]} castShadow>
              <boxGeometry args={[0.14, 0.032, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[-0.075, 0.99, 0.26]}>
              <boxGeometry args={[0.02, 0.02, 0.01]} />
              <meshStandardMaterial color="#2C3035" metalness={0.85} roughness={0.2} />
            </mesh>
            {/* Lower horizontal chest strap tab + metallic square stud */}
            <mesh position={[-0.025, 0.91, 0.246]} rotation={[-0.06, 0, 0]} castShadow>
              <boxGeometry args={[0.14, 0.032, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            <mesh position={[-0.075, 0.91, 0.254]}>
              <boxGeometry args={[0.02, 0.02, 0.01]} />
              <meshStandardMaterial color="#2C3035" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        )}

        {/* Qatari Long Concealed Placket with Crisp Pointed Triangular Tip */}
        {isQatari && (
          <group>
            <mesh position={[0, 0.84, 0.238]} rotation={[-0.07, 0, 0]} castShadow>
              <boxGeometry args={[0.074, 0.74, 0.014]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Triangular pointed bottom finish */}
            <mesh position={[0, 0.445, 0.214]} rotation={[Math.PI / 2, 0, Math.PI / 4]}>
              <boxGeometry args={[0.052, 0.014, 0.052]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
          </group>
        )}

        {/* Kuwaiti Classic Wide Concealed Placket */}
        {config.cutId === "kuwaiti-classic" && (
          <mesh position={[0, 0.87, 0.238]} rotation={[-0.075, 0, 0]} castShadow>
            <boxGeometry args={[0.105, 0.68, 0.014]} />
            <meshPhysicalMaterial {...mainFabricMatProps} />
          </mesh>
        )}

        {/* Kuwaiti Contrast Trim Placket + Exposed Buttons + Horizontal Bar-Tack */}
        {isKuwaitiContrast && (
          <group>
            <mesh position={[0, 0.86, 0.238]} rotation={[-0.075, 0, 0]} castShadow>
              <boxGeometry args={[0.088, 0.68, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* 3 exposed chest buttons */}
            {[1.07, 0.93, 0.79].map((by, idx) => (
              <mesh
                key={idx}
                position={[0, by, 0.246 - idx * 0.008]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.012, 0.012, 0.012, 20]} />
                <meshStandardMaterial
                  color={config.trimColor}
                  roughness={0.5}
                  metalness={0.1}
                />
              </mesh>
            ))}
            {/* Signature horizontal contrast bar-tack */}
            <mesh position={[0, 0.56, 0.222]}>
              <boxGeometry args={[0.088, 0.012, 0.016]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.55} />
            </mesh>
          </group>
        )}

        {/* Bahraini / Abboodi Chevron V-Yoke Seam + 3 Minimal Small Buttons */}
        {isBahraini && (
          <group>
            {/* Slim center placket */}
            <mesh position={[0, 0.88, 0.236]} rotation={[-0.075, 0, 0]}>
              <boxGeometry args={[0.056, 0.64, 0.01]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Left subtle chevron V-yoke stitching */}
            <mesh position={[-0.17, 1.0, 0.225]} rotation={[0.08, -0.18, 0.56]}>
              <boxGeometry args={[0.38, 0.006, 0.006]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.75} />
            </mesh>
            {/* Right subtle chevron V-yoke stitching */}
            <mesh position={[0.17, 1.0, 0.225]} rotation={[0.08, 0.18, -0.56]}>
              <boxGeometry args={[0.38, 0.006, 0.006]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.75} />
            </mesh>
            {/* 3 delicate small buttons */}
            {[1.1, 0.96, 0.82].map((by, idx) => (
              <mesh
                key={idx}
                position={[0, by, 0.244 - idx * 0.008]}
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
          <group position={[0.19, 0.89, 0.205]} rotation={[-0.08, 0.28, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.165, 0.2, 0.012]} />
              <meshPhysicalMaterial {...mainFabricMatProps} />
            </mesh>
            {/* Subtle pocket top hem */}
            <mesh position={[0, 0.095, 0.007]}>
              <boxGeometry args={[0.166, 0.025, 0.006]} />
              <meshStandardMaterial color={config.colorHex} roughness={0.55} />
            </mesh>
          </group>
        )}

        {/* Cuff Accents (Embroidered Omani / Piped Contrast Kuwaiti / Buttoned Barrel) */}
        {(isOmani || isKuwaitiContrast || isFittedCuff) && (
          <>
            {([-1, 1] as const).map((side) => (
              <group key={side} position={[side * 0.59, -0.21, 0.094]} rotation={[0.12, 0, side * -0.02]}>
                {isOmani && (
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.095, 0.011, 14, 36]} />
                    <meshStandardMaterial
                      color={config.embroideryColor}
                      roughness={0.6}
                      metalness={0.14}
                    />
                  </mesh>
                )}
                {isKuwaitiContrast && (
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
                {isFittedCuff && !isKuwaitiContrast && (
                  <group>
                    <mesh position={[0, 0.055, 0]}>
                      <cylinderGeometry args={[0.077, 0.074, 0.115, 32, 1, true]} />
                      <meshPhysicalMaterial {...mainFabricMatProps} />
                    </mesh>
                    {/* Cuff button / cufflink */}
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
            {/* Neck Ring */}
            <mesh position={[0, 1.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.195, 0.005, 10, 64]} />
              <meshBasicMaterial color="#C5A059" transparent opacity={0.9} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.28, 1.29, 0.15]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-gold backdrop-blur-sm">
                NECK {config.measurements.neck} {u}
              </div>
            </Html>

            {/* Shoulder Span Bar */}
            <mesh position={[0, 1.11, 0.25]}>
              <boxGeometry args={[0.92, 0.006, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0, 1.15, 0.34]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-gold backdrop-blur-sm">
                SHOULDER {config.measurements.shoulder} {u}
              </div>
            </Html>

            {/* Chest Ring */}
            <mesh position={[0, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.65, 1]}>
              <torusGeometry args={[0.45, 0.006, 10, 64]} />
              <meshBasicMaterial color="#DEC082" transparent opacity={0.9} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.55, 0.78, 0.2]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-gold backdrop-blur-sm">
                CHEST {config.measurements.chest} {u}
              </div>
            </Html>

            {/* Waist Ring */}
            <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 0.68, 1]}>
              <torusGeometry args={[0.37, 0.006, 10, 64]} />
              <meshBasicMaterial color="#C5A059" transparent opacity={0.85} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[-0.5, 0.15, 0.2]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-gold backdrop-blur-sm">
                WAIST {config.measurements.waist} {u}
              </div>
            </Html>

            {/* Sleeve Length Line */}
            <mesh position={[0.74, 0.4, 0.08]} rotation={[0.04, 0, -0.17]}>
              <boxGeometry args={[0.006, 1.24, 0.006]} />
              <meshBasicMaterial color="#DEC082" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.88, 0.28, 0.15]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-gold backdrop-blur-sm">
                SLEEVE {config.measurements.sleeve} {u}
              </div>
            </Html>

            {/* Full Length Vertical Guide */}
            <mesh position={[-0.76, -0.2, 0.05]}>
              <boxGeometry args={[0.006, 2.9, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[-0.82, -0.6, 0.12]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-gold backdrop-blur-sm">
                LENGTH {config.measurements.length} {u}
              </div>
            </Html>
          </group>
        )}
      </group>

      {/* ============================================================
          LUXURY ILLUMINATED ATELIER PEDESTAL
          ============================================================ */}
      <group position={[0, -1.84, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1.08, 1.15, 0.16, 64]} />
          <meshStandardMaterial color="#141414" roughness={0.35} metalness={0.5} />
        </mesh>
        {/* Inner top matte slate surface */}
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[1.04, 64]} />
          <meshStandardMaterial color="#1C1B19" roughness={0.55} metalness={0.2} />
        </mesh>
        {/* Illuminated Brushed Omani Gold Base Ring */}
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
        {/* Subtle upper gold accent hairline */}
        <mesh position={[0, 0.081, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.06, 0.005, 12, 96]} />
          <meshStandardMaterial color="#C5A059" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>

      {/* Subtle Cut Label Metadata (kept accessible for debugging/HUD) */}
      <group visible={false} name={cut.id} />
    </group>
  );
}
