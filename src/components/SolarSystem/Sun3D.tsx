import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

export function Sun3D() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group>
      {/* Sun core */}
      <Sphere ref={meshRef} args={[2, 32, 32]}>
        <meshBasicMaterial color="#FDB813" />
      </Sphere>

      {/* Sun glow */}
      <Sphere args={[2.3, 32, 32]}>
        <meshBasicMaterial color="#FDB813" transparent opacity={0.3} />
      </Sphere>

      {/* Outer glow */}
      <Sphere args={[2.6, 32, 32]}>
        <meshBasicMaterial color="#FF8C00" transparent opacity={0.15} />
      </Sphere>

      {/* Light source */}
      <pointLight color="#FFF5E6" intensity={2} distance={100} />
    </group>
  );
}
