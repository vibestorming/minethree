import { usePlane } from "@react-three/cannon";
import { useFrame } from "@react-three/fiber";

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
      <planeGeometry attach="geometry" args={[200, 200]} />
      <meshStandardMaterial attach="material" color="lightgray" />
    </mesh>
  );
}
