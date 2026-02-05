import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Ring, Html } from "@react-three/drei";
import * as THREE from "three";
import type { Planet } from "@/data/planets";

interface Planet3DProps {
  planet: Planet;
  onClick: (planet: Planet) => void;
  isSelected: boolean;
}

export function Planet3D({ planet, onClick, isSelected }: Planet3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += planet.orbitSpeed * 0.002;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  const hasSaturnRings = planet.id === "saturn";

  return (
    <group ref={orbitRef}>
      {/* Orbit line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planet.orbitRadius - 0.02, planet.orbitRadius + 0.02, 64]} />
        <meshBasicMaterial color="#1a3a5c" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>

      {/* Planet */}
      <group position={[planet.orbitRadius, 0, 0]}>
        <Sphere
          ref={meshRef}
          args={[planet.size, 32, 32]}
          onClick={(e) => {
            e.stopPropagation();
            onClick(planet);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "default";
          }}
        >
          <meshStandardMaterial
            color={planet.color}
            emissive={planet.color}
            emissiveIntensity={hovered || isSelected ? 0.4 : 0.1}
            roughness={0.8}
          />
        </Sphere>

        {/* Saturn's rings */}
        {hasSaturnRings && (
          <Ring
            args={[planet.size * 1.4, planet.size * 2.2, 64]}
            rotation={[-Math.PI / 2.5, 0, 0]}
          >
            <meshBasicMaterial color="#D4C4A8" transparent opacity={0.6} side={THREE.DoubleSide} />
          </Ring>
        )}

        {/* Hover label */}
        {hovered && (
          <Html distanceFactor={8} position={[0, planet.size + 0.5, 0]}>
            <div className="glass px-3 py-1 rounded-full text-sm font-medium text-primary whitespace-nowrap">
              {planet.name}
            </div>
          </Html>
        )}

        {/* Selection indicator */}
        {isSelected && (
          <mesh>
            <ringGeometry args={[planet.size + 0.2, planet.size + 0.25, 32]} />
            <meshBasicMaterial color="#00d4ff" transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>
    </group>
  );
}
