import { useMemo } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { extrudeProfile, useParts } from "@/components/kit/codeModel";

const LOGO_TEXTURE_URL = "https://storage.googleapis.com/webild/users/user_3ND0zEh4fOKZdQDP1NqrnJFvxBI/uploaded-1796992323654-ng1hdfu8.png";

function roundedRectShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createTMarkShape() {
  const shape = new THREE.Shape();
  // Stylized T mark geometry cutout/emboss
  shape.moveTo(-0.75, 0.7);
  shape.lineTo(0.75, 0.7);
  shape.lineTo(0.75, 0.38);
  shape.lineTo(0.24, 0.38);
  shape.lineTo(0.24, -0.7);
  shape.lineTo(-0.24, -0.7);
  shape.lineTo(-0.24, 0.38);
  shape.lineTo(-0.75, 0.38);
  shape.closePath();
  return shape;
}

export default function TulishLogoModel() {
  const rawTexture = useTexture(LOGO_TEXTURE_URL);

  const texture = useMemo(() => {
    const tex = rawTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [rawTexture]);

  const parts = useParts(() => {
    // Geometries
    const outerBadgeGeo = extrudeProfile(roundedRectShape(2.4, 2.4, 0.5), 0.36, 0.08);
    const innerBadgeGeo = extrudeProfile(roundedRectShape(2.1, 2.1, 0.4), 0.42, 0.06);

    const tGeo = extrudeProfile(createTMarkShape(), 0.28, 0.05);

    const ringGeo = new THREE.TorusGeometry(1.42, 0.05, 32, 64);
    const innerRingGeo = new THREE.TorusGeometry(1.2, 0.03, 32, 64);

    const logoPlaneGeo = new THREE.PlaneGeometry(1.95, 1.95);

    // Materials
    const darkBodyMat = new THREE.MeshPhysicalMaterial({
      name: "paint",
      color: "#35363b",
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });

    const chromeMat = new THREE.MeshPhysicalMaterial({
      name: "chrome",
      color: "#d8dde5",
      metalness: 0.95,
      roughness: 0.12,
      clearcoat: 1,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      name: "accent",
      color: "#d9ff5c",
      emissive: "#a6d610",
      emissiveIntensity: 0.35,
      metalness: 0.5,
      roughness: 0.2,
      clearcoat: 1,
    });

    const logoTexMat = new THREE.MeshStandardMaterial({
      name: "logo-texture",
      map: texture,
      transparent: true,
      depthWrite: false,
      roughness: 0.15,
      metalness: 0.2,
    });

    return {
      outerBadgeGeo,
      innerBadgeGeo,
      tGeo,
      ringGeo,
      innerRingGeo,
      logoPlaneGeo,
      darkBodyMat,
      chromeMat,
      accentMat,
      logoTexMat,
    };
  }, [texture]);

  return (
    <group name="tulish-logo">
      <group name="part-body">
        {/* Outer frame */}
        <mesh name="outer-frame" geometry={parts.outerBadgeGeo} material={parts.darkBodyMat} />

        {/* Raised inner medallion */}
        <mesh name="inner-medallion" geometry={parts.innerBadgeGeo} material={parts.darkBodyMat} position={[0, 0, 0.02]} />

        {/* Beveled metallic ring */}
        <mesh name="chrome-ring" geometry={parts.ringGeo} material={parts.chromeMat} position={[0, 0, 0.22]} />
        <mesh name="accent-ring" geometry={parts.innerRingGeo} material={parts.accentMat} position={[0, 0, 0.24]} />

        {/* 3D Extruded T Monogram mark */}
        <mesh name="t-mark" geometry={parts.tGeo} material={parts.accentMat} position={[0, 0, 0.12]} />

        {/* Front Tulish Logo Texture overlay */}
        <mesh name="front-logo-plane" geometry={parts.logoPlaneGeo} material={parts.logoTexMat} position={[0, 0, 0.27]} />

        {/* Back Tulish Logo Texture overlay */}
        <mesh name="back-logo-plane" geometry={parts.logoPlaneGeo} material={parts.logoTexMat} position={[0, 0, -0.27]} rotation={[0, Math.PI, 0]} />
      </group>
    </group>
  );
}
