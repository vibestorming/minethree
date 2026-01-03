import { usePlane } from "@react-three/cannon";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

export function Ground() {
  const [ref, api] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.5, 0],
  }));

  // The physics plane is infinite, but the visual mesh is finite.
  // To prevent the user from seeing the edge of the world, we move the ground
  // to follow the camera position on every frame.
  useFrame(({ camera }) => {
    api.position.set(camera.position.x, -0.5, camera.position.z);
  });

  return (
    <mesh ref={ref}>
      <planeGeometry attach="geometry" args={[100, 100]} />
      <meshStandardMaterial attach="material" color="lightgray" />
    </mesh>
  );
}
