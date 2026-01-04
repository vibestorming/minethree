import { useFrame } from "@react-three/fiber";
import { useRef, forwardRef } from "react";
import { moonTexture } from "@textures";

export const Moon = forwardRef((props, ref) => {
  const groupRef = useRef();
  const lightRef = useRef();
  const radius = 100;

  useFrame(({ camera }) => {
    // Move moon with camera
    if (groupRef.current) {
      groupRef.current.position.copy(camera.position);
    }

    // Update Light
    if (lightRef.current && ref.current) {
      lightRef.current.intensity = Math.max(
        0,
        Math.min(0.3, ref.current.position.y / radius)
      );
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[8, 32, 32]} />
          <meshStandardMaterial
            map={moonTexture}
            emissiveMap={moonTexture}
            emissive="#eeeeee"
            emissiveIntensity={1}
          />
        </mesh>
        <directionalLight ref={lightRef} color="#eeeeee" />
      </group>
    </group>
  );
});
