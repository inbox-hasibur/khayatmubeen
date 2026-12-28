"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { CustomBuildConfig } from "@/store/useStore";
import { FABRICS, REGIONAL_CUTS, ButtonMaterial } from "@/lib/catalog";
import { getEmbroideryPBRSet, getFabricPBRSet } from "./fabricTextures";

interface ThobeModelProps {
  config: CustomBuildConfig;
  activeStep: number;
  autoSpin: boolean;
}

function getButtonProps(mat: ButtonMaterial, fallbackColor: string) {
  switch (mat) {
    case "pearl":
      return { color: "#F7F4EC", roughness: 0.12, metalness: 0.2, rim: "#E5DFD2" };
    case "matte-black":
      return { color: "#151515", roughness: 0.65, metalness: 0.08, rim: "#2B2B2B" };
    case "gold-rimmed":
      return { color: "#F6F2E8", roughness: 0.16, metalness: 0.22, rim: "#C5A059" };
    case "brushed-silver":
      return { color: "#C8CDD4", roughness: 0.2, metalness: 0.92, rim: "#9CA3AF" };
    case "hidden-snap":
    default:
      return { color: fallbackColor, roughness: 0.62, metalness: 0.06, rim: fallbackColor };
  }
}

/**
 * Couture-grade sculpted Dishdasha / Thobe body with baked Ambient Occlusion
 * vertex colors inside gravity pleats and smooth anatomical torso/shoulder volume.
 */
function buildThobeTorsoGeometry(emiratiFlow: boolean): THREE.BufferGeometry {
  const heightSegs = 76;
  const radialSegs = 96;
  const yBottom = -1.65;
  const yTop = 1.24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const v = iy / heightSegs;
    const y = THREE.MathUtils.lerp(yBottom, yTop, v);

    let rx = 0.43;
    let rz = 0.27;
    const flare = emiratiFlow ? 0.515 : 0.455;

    if (v < 0.62) {
      const t = v / 0.62;
      rx = THREE.MathUtils.lerp(flare, 0.355, Math.pow(t, 0.8));
      rz = THREE.MathUtils.lerp(emiratiFlow ? 0.305 : 0.28, 0.215, Math.pow(t, 0.8));
    } else if (v < 0.915) {
      // Broad tailored chest holding natural width up to the shoulder line
      const t = (v - 0.62) / 0.295;
      rx = THREE.MathUtils.lerp(0.355, 0.455, Math.sin(t * Math.PI * 0.5));
      rz = THREE.MathUtils.lerp(0.215, 0.228, Math.sin(t * Math.PI * 0.5));
    } else {
      // Smooth tailored horizontal shoulder curve tapering naturally into collar opening
      const t = (v - 0.915) / 0.085;
      const eased = Math.pow(t, 1.85);
      rx = THREE.MathUtils.lerp(0.455, 0.168, eased);
      rz = THREE.MathUtils.lerp(0.228, 0.145, Math.pow(t, 1.45));
    }

    const drapeAmp = Math.max(0, 1 - v * 1.32) * (emiratiFlow ? 0.04 : 0.028);

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = u * Math.PI * 2;
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      const waveA = Math.sin(theta * 5 + 0.12);
      const waveB = Math.cos(theta * 9 + 0.65);
      const waveC = Math.sin(theta * 14 - 0.3);
      const foldNorm = waveA * 0.62 + waveB * 0.26 + waveC * 0.12;
      const fold = foldNorm * drapeAmp;

      const chestFactor =
        v > 0.58 && v < 0.93 && cosT > 0
          ? Math.sin(((v - 0.58) / 0.35) * Math.PI) * Math.pow(cosT, 1.2)
          : 0;
      const frontBulge = chestFactor * 0.032;

      const backBlade =
        v > 0.68 && v < 0.94 && cosT < 0
          ? Math.sin(((v - 0.68) / 0.26) * Math.PI) * Math.abs(cosT) * 0.02
          : 0;

      const squaring = v > 0.72 && v < 0.95 ? 1 + 0.04 * Math.pow(Math.abs(sinT), 2) : 1;

      const x = sinT * (rx * squaring + fold);
      const z = cosT * (rz + fold * 0.62) + frontBulge - backBlade;

      positions.push(x, y, z);
      uvs.push(u, v);

      const pleatAO = foldNorm < 0 ? 1 + foldNorm * (1 - v) * 0.15 : 1 + foldNorm * 0.025;
      const hemAO = v < 0.08 ? THREE.MathUtils.lerp(0.88, 1.0, v / 0.08) : 1.0;
      const underArmAO =
        Math.abs(sinT) > 0.82 && v > 0.58 && v < 0.76 ? 0.92 : 1.0;
      const shade = Math.max(0.8, Math.min(1.0, pleatAO * hemAO * underArmAO));
      colors.push(shade, shade, shade);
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
  geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Raglan-blended sculpted sleeves seated inside the broad torso armhole.
 */
function buildSleeveGeometry(side: 1 | -1, isFittedCuff: boolean): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.36, 0.93, -0.01),
    new THREE.Vector3(side * 0.5, 0.72, 0.018),
    new THREE.Vector3(side * 0.57, 0.25, 0.052),
    new THREE.Vector3(side * 0.59, -0.22, 0.092),
  ]);

  const tubularSegs = 40;
  const radialSegs = 36;
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const p = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    const armRadius = isFittedCuff
      ? THREE.MathUtils.lerp(0.142, 0.072, Math.pow(t, 0.85))
      : THREE.MathUtils.lerp(0.142, 0.098, Math.pow(t, 0.85));

    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const theta = u * Math.PI * 2;
      // Subtle organic elbow cloth compression ripples
      const elbowEnv = Math.exp(-Math.pow((t - 0.54) / 0.18, 2));
      const ripple =
        Math.sin(t * Math.PI * 8 + theta * 2) * 0.0055 * elbowEnv +
        Math.cos(theta * 5) * 0.003 * (1 - t);
      const r = armRadius + ripple;

      const vx = p.x + (Math.cos(theta) * N.x + Math.sin(theta) * B.x) * r;
      const vy = p.y + (Math.cos(theta) * N.y + Math.sin(theta) * B.y) * r;
      const vz = p.z + (Math.cos(theta) * N.z + Math.sin(theta) * B.z) * r;
      positions.push(vx, vy, vz);
      uvs.push(u, t);

      // Gentle inner-sleeve shadow AO
      const creaseAO = 0.94 + Math.cos(theta * 2) * 0.04 - elbowEnv * 0.04;
      const s = Math.max(0.82, Math.min(1.0, creaseAO));
      colors.push(s, s, s);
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
  geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Curved folded outer collar ribbon for authentic Qatari & Kuwaiti Government Shirt Collars.
 * Replaces flat boxes with smoothly swept wraparound couture lapel geometry.
 */
function buildFoldedShirtCollarGeometry(): THREE.BufferGeometry {
  const segsU = 56;
  const segsV = 8;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const gapAngle = 0.28; // front throat parting

  for (let iv = 0; iv <= segsV; iv++) {
    const v = iv / segsV; // 0 bottom edge -> 1 top fold
    for (let iu = 0; iu <= segsU; iu++) {
      const u = iu / segsU;
      const theta = gapAngle + u * (Math.PI * 2 - gapAngle * 2); // 0 = front +Z
      // Collar dips forward into crisp pointed tips near front parting
      const frontProximity = Math.pow(Math.max(0, Math.cos(theta)), 3);
      const bottomY = -0.025 - frontProximity * 0.042;
      const topY = 0.056;
      const y = THREE.MathUtils.lerp(bottomY, topY, v);

      const baseR = THREE.MathUtils.lerp(0.194, 0.162, Math.pow(v, 0.72));
      const rx = baseR * 1.03;
      const rz = baseR * 0.96;

      positions.push(Math.sin(theta) * rx, y, Math.cos(theta) * rz);
      uvs.push(u, v);
    }
  }

  const row = segsU + 1;
  for (let iv = 0; iv < segsV; iv++) {
    for (let iu = 0; iu < segsU; iu++) {
      const a = iv * row + iu;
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
 * Curved placket hugging the front chest slope seamlessly.
 */
function buildCurvedChestPlacketGeometry(
  width: number,
  yTop: number,
  yBottom: number,
  pointedTip: boolean
): THREE.BufferGeometry {
  const segsY = 20;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segsY; i++) {
    const t = i / segsY;
    const y = THREE.MathUtils.lerp(yBottom, yTop, t);
    const vNorm = (y - -1.65) / (1.24 - -1.65);

    // Match exact torso chest + shoulder curve with crisp surface offset
    let rzBase = 0.215;
    if (vNorm < 0.62) {
      const tt = vNorm / 0.62;
      rzBase = THREE.MathUtils.lerp(0.28, 0.215, Math.pow(tt, 0.8));
    } else if (vNorm < 0.915) {
      const tt = (vNorm - 0.62) / 0.295;
      rzBase = THREE.MathUtils.lerp(0.215, 0.228, Math.sin(tt * Math.PI * 0.5));
    } else {
      const tt = (vNorm - 0.915) / 0.085;
      rzBase = THREE.MathUtils.lerp(0.228, 0.145, Math.pow(tt, 1.45));
    }
    const frontBulge =
      vNorm > 0.58 && vNorm < 0.93
        ? Math.sin(((vNorm - 0.58) / 0.35) * Math.PI) * 0.032
        : 0;
    const z = rzBase + frontBulge + 0.014;

    const halfW = pointedTip && t < 0.09 ? (width * 0.5) * (t / 0.09) : width * 0.5;
    positions.push(-halfW, y, z, halfW, y, z);
    uvs.push(0, 1 - t, 1, 1 - t);
  }

  for (let i = 0; i < segsY; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, d, a, d, c);
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/** Realistic beveled couture button with outer rim and recessed center */
function CoutureButton({
  position,
  rotation = [Math.PI / 2, 0, 0] as [number, number, number],
  radius = 0.012,
  props,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  radius?: number;
  props: { color: string; roughness: number; metalness: number; rim: string };
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <cylinderGeometry args={[radius, radius, 0.007, 24]} />
        <meshStandardMaterial color={props.color} roughness={props.roughness} metalness={props.metalness} />
      </mesh>
      <mesh position={[0, 0.0038, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius * 0.88, radius * 0.14, 10, 24]} />
        <meshStandardMaterial color={props.rim} roughness={0.28} metalness={0.55} />
      </mesh>
    </group>
  );
}

export default function ThobeModel({ config, activeStep, autoSpin }: ThobeModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const tasselRef = useRef<THREE.Group>(null);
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
  const leftSleeveGeom = useMemo(() => buildSleeveGeometry(-1, isFittedCuff), [isFittedCuff]);
  const rightSleeveGeom = useMemo(() => buildSleeveGeometry(1, isFittedCuff), [isFittedCuff]);
  const foldedCollarGeom = useMemo(() => buildFoldedShirtCollarGeometry(), []);

  const omaniPlacketGeom = useMemo(
    () => buildCurvedChestPlacketGeometry(0.098, 1.21, 0.52, false),
    []
  );
  const qatariPlacketGeom = useMemo(
    () => buildCurvedChestPlacketGeometry(0.076, 1.21, 0.43, true),
    []
  );
  const stdPlacketGeom = useMemo(
    () => buildCurvedChestPlacketGeometry(0.092, 1.21, 0.54, false),
    []
  );
  const widePlacketGeom = useMemo(
    () => buildCurvedChestPlacketGeometry(0.108, 1.21, 0.55, false),
    []
  );
  const slimPlacketGeom = useMemo(
    () => buildCurvedChestPlacketGeometry(0.058, 1.21, 0.56, false),
    []
  );

  const furakhaCordGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.03, 0.04, -0.02),
      new THREE.Vector3(0.015, -0.02, 0.025),
      new THREE.Vector3(0.0, -0.1, 0.045),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.0075, 10, false);
  }, []);

  const tarbooshCordGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.21, 0.215),
      new THREE.Vector3(0, 0.96, 0.258),
      new THREE.Vector3(0.004, 0.68, 0.252),
      new THREE.Vector3(0, 0.34, 0.236),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.01, 12, false);
  }, []);

  const pbrSet = useMemo(() => getFabricPBRSet(fabric.weave), [fabric.weave]);
  const embPBR = useMemo(
    () => getEmbroideryPBRSet(config.colorHex, config.embroideryColor),
    [config.colorHex, config.embroideryColor]
  );

  const buttonProps = useMemo(
    () => getButtonProps(config.buttonMaterial, config.colorHex),
    [config.buttonMaterial, config.colorHex]
  );

  const normalScaleVec = useMemo(
    () =>
      new THREE.Vector2(
        activeStep === 3 ? 0.95 : 0.38,
        activeStep === 3 ? 0.95 : 0.38
      ),
    [activeStep]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      if (autoSpin && activeStep === 1) {
        groupRef.current.rotation.y += delta * 0.28;
      } else {
        groupRef.current.position.y = Math.sin(t * 0.85) * 0.012;
      }
    }
    if (tasselRef.current) {
      tasselRef.current.rotation.z = Math.sin(t * 1.45) * 0.025;
      tasselRef.current.rotation.x = Math.cos(t * 1.05) * 0.012;
    }
    if (ringRef.current) {
      const mat = ringRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.05 + Math.sin(t * 2) * 0.2;
    }
  });

  // Natural matte woven cotton / wool response (fixes harsh roughnessMap specular multiplication)
  const matteRoughness =
    fabric.weave === "wool" || fabric.weave === "linen" ? 0.96 : 0.88;

  const mainFabricMatProps = {
    color: config.colorHex,
    map: pbrSet.colorMap,
    normalMap: pbrSet.normalMap,
    normalScale: normalScaleVec,
    roughness: matteRoughness,
    metalness: 0.0,
    envMapIntensity: 0.35,
    sheen: fabric.weave === "toyobo" || fabric.weave === "poplin" ? 0.3 : 0.18,
    sheenRoughness: 0.82,
    sheenColor: new THREE.Color("#fffcf5"),
    vertexColors: true,
    side: THREE.DoubleSide as THREE.Side,
  };

  const detailFabricMatProps = {
    color: config.colorHex,
    map: pbrSet.colorMap,
    normalMap: pbrSet.normalMap,
    normalScale: normalScaleVec,
    roughness: matteRoughness,
    metalness: 0.0,
    envMapIntensity: 0.35,
    sheen: fabric.weave === "toyobo" || fabric.weave === "poplin" ? 0.3 : 0.18,
    sheenRoughness: 0.82,
    sheenColor: new THREE.Color("#fffcf5"),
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

  const renderCollarButtons = (yCenter: number, zFront: number, forceColor?: string) => {
    if (config.collarButtonCount === 0) return null;
    const bp = forceColor ? { ...buttonProps, color: forceColor, rim: forceColor } : buttonProps;
    if (config.collarButtonCount === 1) {
      return <CoutureButton position={[0, yCenter, zFront]} radius={0.0115} props={bp} />;
    }
    return (
      <>
        <CoutureButton position={[0, yCenter + 0.022, zFront - 0.002]} radius={0.0105} props={bp} />
        <CoutureButton position={[0, yCenter - 0.022, zFront + 0.003]} radius={0.0105} props={bp} />
      </>
    );
  };

  return (
    <group position={[0, -0.05, 0]}>
      <group ref={groupRef}>
        {/* Couture Sculpted Torso with Baked Pleat AO */}
        <mesh geometry={torsoGeom} castShadow receiveShadow>
          <meshPhysicalMaterial {...mainFabricMatProps} />
        </mesh>

        {/* Rounded Tailored Shoulder Caps blending Torso smoothly into Sleeves */}
        {([-1, 1] as const).map((side) => (
          <mesh
            key={`shcap-${side}`}
            position={[side * 0.37, 0.935, -0.01]}
            scale={[1.08, 0.95, 1.02]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[0.142, 28, 24]} />
            <meshPhysicalMaterial {...detailFabricMatProps} />
          </mesh>
        ))}

        {/* Raglan-Seated Sculpted Sleeves with Elbow Crease AO */}
        <mesh geometry={leftSleeveGeom} castShadow receiveShadow>
          <meshPhysicalMaterial {...mainFabricMatProps} />
        </mesh>
        <mesh geometry={rightSleeveGeom} castShadow receiveShadow>
          <meshPhysicalMaterial {...mainFabricMatProps} />
        </mesh>

        {/* Double-Folded Stitched Bottom Hem Rim */}
        <mesh
          position={[0, -1.615, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.0, emiratiFlow ? 0.605 : 0.62, 1]}
        >
          <torusGeometry args={[emiratiFlow ? 0.508 : 0.452, 0.006, 12, 96]} />
          <meshStandardMaterial color={config.colorHex} roughness={0.92} />
        </mesh>

        {/* Sculpted Inner Neck Cavity tucked strictly INSIDE the collar ring */}
        <mesh position={[0, 1.18, -0.005]} castShadow>
          <cylinderGeometry args={[0.128, 0.142, 0.15, 36]} />
          <meshStandardMaterial color="#181614" roughness={0.96} metalness={0.0} />
        </mesh>
        {/* Subtle Gold Woven Brand Tag inside back collar */}
        <mesh position={[0, 1.215, -0.126]} rotation={[0.08, 0, 0]}>
          <boxGeometry args={[0.082, 0.025, 0.004]} />
          <meshStandardMaterial color="#C5A059" roughness={0.45} metalness={0.55} />
        </mesh>

        {/* ============================================================
            COUTURE COLLAR ARCHITECTURE
            ============================================================ */}

        {/* 1. Omani Embroidered Round Collarless Neckline */}
        {isOmani && (
          <group position={[0, 1.245, 0.004]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.9, 1]}>
              <torusGeometry args={[0.166, 0.017, 18, 64]} />
              <meshStandardMaterial
                color={config.embroideryColor}
                normalMap={embPBR.normalMap}
                roughness={0.54}
                metalness={0.22}
              />
            </mesh>
            <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.02, 0.88, 1]}>
              <torusGeometry args={[0.16, 0.005, 12, 64]} />
              <meshStandardMaterial color="#EFE7D6" roughness={0.65} />
            </mesh>
          </group>
        )}

        {/* 2. Emirati Minimalist Collarless Neckline */}
        {isEmirati && (
          <mesh position={[0, 1.243, 0.004]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.9, 1]}>
            <torusGeometry args={[0.166, 0.0085, 14, 64]} />
            <meshStandardMaterial color={config.trimColor} roughness={0.62} />
          </mesh>
        )}

        {/* 3. Saudi Structured Mandarin Band Collar */}
        {isSaudi && (
          <group position={[0, 1.28, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.114, 64, 1, true]} />
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            <mesh position={[0, 0.056, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.158, 0.0055, 12, 64]} />
              <meshStandardMaterial color={config.colorHex} roughness={0.5} />
            </mesh>
            {renderCollarButtons(0, 0.17)}
          </group>
        )}

        {/* 4. Qatari & Kuwaiti Government Standard Curved Folded Shirt Collar */}
        {isShirtCollar && (
          <group position={[0, 1.288, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.156, 0.172, 0.125, 64, 1, true]} />
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            {/* True curved wraparound folded shirt collar flaps */}
            <mesh geometry={foldedCollarGeom} castShadow>
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            {renderCollarButtons(-0.008, 0.169)}
          </group>
        )}

        {/* 5. Kuwaiti Classic & Contrast Mandarin Collar */}
        {(isKuwaitiClassic || isKuwaitiContrast) && !isBahraini && (
          <group position={[0, 1.275, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.158, 0.172, 0.104, 64, 1, true]} />
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            {isKuwaitiContrast && (
              <mesh position={[0, 0.052, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.158, 0.007, 14, 64]} />
                <meshStandardMaterial color={config.trimColor} roughness={0.55} />
              </mesh>
            )}
            {renderCollarButtons(0.002, 0.17, isKuwaitiContrast ? config.trimColor : undefined)}
          </group>
        )}

        {/* 6. Abboodi / Bahraini: Open Center Collar Gap (V-Shape or Sharp Box!) */}
        {isBahraini && !isOmani && !isEmirati && !isShirtCollar && (
          <group position={[0, 1.272, 0]}>
            {config.collarGapShape === "sharp-box" ? (
              <>
                <mesh castShadow rotation={[0, 0.24, 0]}>
                  <cylinderGeometry
                    args={[0.158, 0.172, 0.096, 64, 1, true, 0.24, Math.PI * 2 - 0.48]}
                  />
                  <meshPhysicalMaterial {...detailFabricMatProps} />
                </mesh>
                <mesh position={[-0.038, 0, 0.158]} rotation={[0, -0.2, 0]}>
                  <boxGeometry args={[0.008, 0.096, 0.012]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.62} />
                </mesh>
                <mesh position={[0.038, 0, 0.158]} rotation={[0, 0.2, 0]}>
                  <boxGeometry args={[0.008, 0.096, 0.012]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.62} />
                </mesh>
                <mesh position={[0, -0.044, 0.164]}>
                  <boxGeometry args={[0.082, 0.007, 0.012]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.62} />
                </mesh>
              </>
            ) : (
              <>
                <mesh castShadow rotation={[0, 0.14, 0]}>
                  <cylinderGeometry
                    args={[0.158, 0.172, 0.092, 64, 1, true, 0.14, Math.PI * 2 - 0.28]}
                  />
                  <meshPhysicalMaterial {...detailFabricMatProps} />
                </mesh>
                <mesh position={[-0.025, 0.002, 0.162]} rotation={[0, -0.18, 0.28]}>
                  <boxGeometry args={[0.007, 0.094, 0.01]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.62} />
                </mesh>
                <mesh position={[0.025, 0.002, 0.162]} rotation={[0, 0.18, -0.28]}>
                  <boxGeometry args={[0.007, 0.094, 0.01]} />
                  <meshStandardMaterial color={config.trimColor} roughness={0.62} />
                </mesh>
              </>
            )}
          </group>
        )}

        {/* ============================================================
            CURVED CHEST PLACKETS, TASSELS & DETAILS
            ============================================================ */}

        {/* Omani Raised Normal-Mapped Sanjaf Placket + Swaying Furakha */}
        {config.placketStyle === "omani-embroidered" && (
          <group>
            <mesh geometry={omaniPlacketGeom} castShadow receiveShadow>
              <meshPhysicalMaterial
                map={embPBR.colorMap}
                normalMap={embPBR.normalMap}
                normalScale={new THREE.Vector2(1.4, 1.4)}
                roughness={0.52}
                metalness={0.14}
                sheen={0.45}
                side={THREE.DoubleSide}
              />
            </mesh>
            <group ref={tasselRef} position={[-0.1, 1.18, 0.21]}>
              <mesh geometry={furakhaCordGeom} castShadow>
                <meshStandardMaterial color={config.tasselColor} roughness={0.62} />
              </mesh>
              <mesh position={[0, -0.1, 0.045]}>
                <sphereGeometry args={[0.021, 20, 20]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.58} />
              </mesh>
              <mesh position={[-0.003, -0.185, 0.052]} rotation={[0.08, 0, -0.04]} castShadow>
                <coneGeometry args={[0.036, 0.155, 28]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.72} />
              </mesh>
              {/* Gold/accent collar wrap around tassel head */}
              <mesh position={[0, -0.125, 0.047]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.019, 0.004, 10, 24]} />
                <meshStandardMaterial color="#C5A059" metalness={0.85} roughness={0.28} />
              </mesh>
            </group>
          </group>
        )}

        {/* Emirati Flowing Central Braided Tarboosh */}
        {config.placketStyle === "emirati-minimal" && (
          <group>
            <mesh geometry={slimPlacketGeom}>
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            <group ref={tasselRef}>
              <mesh geometry={tarbooshCordGeom} castShadow>
                <meshStandardMaterial color={config.tasselColor} roughness={0.68} />
              </mesh>
              <mesh position={[0.002, 0.77, 0.256]}>
                <cylinderGeometry args={[0.017, 0.015, 0.115, 20]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.62} />
              </mesh>
              <mesh position={[0, 0.27, 0.236]} castShadow>
                <coneGeometry args={[0.03, 0.135, 24]} />
                <meshStandardMaterial color={config.tasselColor} roughness={0.75} />
              </mesh>
            </group>
          </group>
        )}

        {/* Saudi Strapped Placket with Beveled Metallic Square Studs */}
        {config.placketStyle === "saudi-strapped" && (
          <group>
            <mesh geometry={stdPlacketGeom} castShadow>
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            {[0.99, 0.905].map((sy, idx) => (
              <group key={idx} position={[-0.025, sy, 0.268 - idx * 0.003]}>
                <mesh castShadow>
                  <boxGeometry args={[0.142, 0.032, 0.013]} />
                  <meshPhysicalMaterial {...detailFabricMatProps} />
                </mesh>
                <mesh position={[-0.052, 0, 0.009]}>
                  <boxGeometry args={[0.021, 0.021, 0.009]} />
                  <meshStandardMaterial color={buttonProps.rim} metalness={0.92} roughness={0.18} />
                </mesh>
              </group>
            ))}
          </group>
        )}

        {/* Qatari Long Concealed Curved Pointed Placket */}
        {config.placketStyle === "qatari-pointed" && (
          <mesh geometry={qatariPlacketGeom} castShadow>
            <meshPhysicalMaterial {...detailFabricMatProps} />
          </mesh>
        )}

        {/* Kuwaiti Wide Concealed Curved Placket */}
        {config.placketStyle === "kuwaiti-concealed" && (
          <mesh geometry={widePlacketGeom} castShadow>
            <meshPhysicalMaterial {...detailFabricMatProps} />
          </mesh>
        )}

        {/* Kuwaiti Contrast Trim Exposed Buttons + Horizontal Bar-Tack */}
        {config.placketStyle === "kuwaiti-exposed-buttons" && (
          <group>
            <mesh geometry={stdPlacketGeom} castShadow>
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            {[1.07, 0.93, 0.79].map((by, idx) => (
              <CoutureButton
                key={idx}
                position={[0, by, 0.264 - idx * 0.006]}
                radius={0.012}
                props={{ ...buttonProps, color: config.trimColor, rim: config.trimColor }}
              />
            ))}
            <mesh position={[0, 0.545, 0.236]}>
              <boxGeometry args={[0.092, 0.012, 0.014]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.5} />
            </mesh>
          </group>
        )}

        {/* Abboodi / Bahraini Chevron V-Yoke + 3 Delicate Small Couture Buttons */}
        {config.placketStyle === "bahraini-slim-buttons" && (
          <group>
            <mesh geometry={slimPlacketGeom}>
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            <mesh position={[-0.17, 1.0, 0.238]} rotation={[0.08, -0.18, 0.56]}>
              <boxGeometry args={[0.38, 0.0055, 0.006]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.7} />
            </mesh>
            <mesh position={[0.17, 1.0, 0.238]} rotation={[0.08, 0.18, -0.56]}>
              <boxGeometry args={[0.38, 0.0055, 0.006]} />
              <meshStandardMaterial color={config.trimColor} roughness={0.7} />
            </mesh>
            {[1.1, 0.96, 0.82].map((by, idx) => (
              <CoutureButton
                key={idx}
                position={[0, by, 0.262 - idx * 0.006]}
                radius={0.009}
                props={buttonProps}
              />
            ))}
          </group>
        )}

        {/* Tailored Left Chest Pocket with Folded Welt */}
        {(config.pocketStyle === "left-chest" ||
          config.pocketStyle === "chest-plus-phone") && (
          <group position={[0.19, 0.89, 0.214]} rotation={[-0.08, 0.28, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.162, 0.195, 0.012]} />
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
            <mesh position={[0, 0.09, 0.007]}>
              <boxGeometry args={[0.164, 0.026, 0.006]} />
              <meshPhysicalMaterial {...detailFabricMatProps} />
            </mesh>
          </group>
        )}

        {/* Couture Cuff Finishes */}
        {(config.cuffStyle === "omani-embroidered" ||
          config.cuffStyle === "contrast-piped" ||
          isFittedCuff) && (
          <>
            {([-1, 1] as const).map((side) => (
              <group
                key={side}
                position={[side * 0.585, -0.21, 0.094]}
                rotation={[0.12, 0, side * -0.02]}
              >
                {config.cuffStyle === "omani-embroidered" && (
                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.098, 0.0115, 16, 40]} />
                    <meshStandardMaterial
                      color={config.embroideryColor}
                      normalMap={embPBR.normalMap}
                      roughness={0.55}
                      metalness={0.2}
                    />
                  </mesh>
                )}
                {config.cuffStyle === "contrast-piped" && (
                  <group>
                    <mesh position={[0, 0.055, 0]}>
                      <cylinderGeometry args={[0.077, 0.074, 0.112, 36, 1, true]} />
                      <meshPhysicalMaterial {...detailFabricMatProps} />
                    </mesh>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                      <torusGeometry args={[0.075, 0.0065, 12, 40]} />
                      <meshStandardMaterial color={config.trimColor} roughness={0.55} />
                    </mesh>
                  </group>
                )}
                {isFittedCuff && config.cuffStyle !== "contrast-piped" && (
                  <group>
                    <mesh position={[0, 0.055, 0]}>
                      <cylinderGeometry args={[0.077, 0.074, 0.116, 36, 1, true]} />
                      <meshPhysicalMaterial {...detailFabricMatProps} />
                    </mesh>
                    <CoutureButton
                      position={[side * 0.076, 0.05, 0.01]}
                      rotation={[0, 0, Math.PI / 2]}
                      radius={0.0105}
                      props={buttonProps}
                    />
                  </group>
                )}
              </group>
            ))}
          </>
        )}

        {/* Step 4 Blueprint Measurement Overlay */}
        {showMeasurementOverlay && (
          <group>
            <mesh position={[0, 1.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.195, 0.005, 10, 64]} />
              <meshBasicMaterial color="#C5A059" transparent opacity={0.9} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.28, 1.29, 0.15]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                NECK {config.measurements.neck} {u}
              </div>
            </Html>

            <mesh position={[0, 1.11, 0.25]}>
              <boxGeometry args={[0.92, 0.006, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0, 1.15, 0.34]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                SHDR {config.measurements.shoulder} {u}
              </div>
            </Html>

            <mesh position={[0, 0.78, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 0.65, 1]}>
              <torusGeometry args={[0.45, 0.006, 10, 64]} />
              <meshBasicMaterial color="#DEC082" transparent opacity={0.9} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.55, 0.78, 0.2]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                CHEST {config.measurements.chest} {u}
              </div>
            </Html>

            <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.04, 0.68, 1]}>
              <torusGeometry args={[0.37, 0.006, 10, 64]} />
              <meshBasicMaterial color="#C5A059" transparent opacity={0.85} />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[-0.5, 0.15, 0.2]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                WAIST {config.measurements.waist} {u}
              </div>
            </Html>

            <mesh position={[0.72, 0.4, 0.08]} rotation={[0.04, 0, -0.17]}>
              <boxGeometry args={[0.006, 1.24, 0.006]} />
              <meshBasicMaterial color="#DEC082" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0.85, 0.28, 0.15]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                SLV {config.measurements.sleeve} {u}
              </div>
            </Html>

            <Html zIndexRange={[10, 0]} position={[0.75, -0.24, 0.16]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                CUFF {config.measurements.cuff} {u}
              </div>
            </Html>

            <mesh position={[0, -1.62, 0.29]}>
              <boxGeometry args={[emiratiFlow ? 0.98 : 0.9, 0.006, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[0, -1.52, 0.34]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                HEM {config.measurements.bottomWidth} {u}
              </div>
            </Html>

            <mesh position={[-0.76, -0.2, 0.05]}>
              <boxGeometry args={[0.006, 2.9, 0.006]} />
              <meshBasicMaterial color="#C5A059" />
            </mesh>
            <Html zIndexRange={[10, 0]} position={[-0.82, -0.6, 0.12]} center>
              <div className="pointer-events-none whitespace-nowrap rounded-full border border-gold/60 bg-charcoal/90 px-2 py-0.5 text-[9px] font-medium text-gold backdrop-blur-sm">
                LEN {config.measurements.length} {u}
              </div>
            </Html>
          </group>
        )}
      </group>

      {/* Luxury Museum Atelier Pedestal */}
      <group position={[0, -1.84, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[1.08, 1.15, 0.16, 64]} />
          <meshStandardMaterial color="#181715" roughness={0.3} metalness={0.62} />
        </mesh>
        <mesh position={[0, 0.082, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[1.04, 64]} />
          <meshStandardMaterial color="#211F1C" roughness={0.5} metalness={0.25} />
        </mesh>
        <mesh ref={ringRef} position={[0, -0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.14, 0.015, 16, 96]} />
          <meshStandardMaterial
            color="#C5A059"
            emissive="#C5A059"
            emissiveIntensity={1.15}
            roughness={0.22}
            metalness={0.92}
          />
        </mesh>
        <mesh position={[0, 0.081, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.06, 0.0055, 12, 96]} />
          <meshStandardMaterial color="#C5A059" metalness={0.94} roughness={0.24} />
        </mesh>
      </group>

      <group visible={false} name={cut.id} />
    </group>
  );
}
