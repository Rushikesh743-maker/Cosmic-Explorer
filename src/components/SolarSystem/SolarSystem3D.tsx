import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Planet3D } from "./Planet3D";
import { Sun3D } from "./Sun3D";
import { Stars } from "./Stars";
import { planets, type Planet } from "@/data/planets";
import { PlanetDetails } from "./PlanetDetails";

export function SolarSystem3D() {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] lg:h-[800px]">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 30, 40]} fov={50} />
          <ambientLight intensity={0.1} />
          <Stars />
          <Sun3D />
          {planets.map((planet) => (
            <Planet3D
              key={planet.id}
              planet={planet}
              onClick={setSelectedPlanet}
              isSelected={selectedPlanet?.id === planet.id}
            />
          ))}
          <OrbitControls
            enablePan={false}
            minDistance={15}
            maxDistance={80}
            maxPolarAngle={Math.PI / 1.8}
            autoRotate
            autoRotateSpeed={0.3}
          />
        </Suspense>
      </Canvas>

      {/* Planet Details Panel */}
      <PlanetDetails
        planet={selectedPlanet}
        onClose={() => setSelectedPlanet(null)}
      />

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 glass px-4 py-2 rounded-lg text-sm text-muted-foreground">
        <span className="text-primary">Click</span> a planet to explore • <span className="text-primary">Drag</span> to rotate • <span className="text-primary">Scroll</span> to zoom
      </div>
    </div>
  );
}
