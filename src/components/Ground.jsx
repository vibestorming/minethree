import { usePlane } from "@react-three/cannon";
import { useFrame } from "@react-three/fiber";
import { useStore } from "@hooks/useStore";

export function Ground() {
  const [ref, api] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.5, 0],
  }));

  const addBlock = useStore((state) => state.addBlock);

  const handleClickGround = (e) => {
    e.stopPropagation();

    // Right click adds block
    if (e.button === 2) {
      const [x, y, z] = Object.values(e.point).map((n) => Math.ceil(n));
      addBlock(x, y, z);
    }
  };

  // The physics plane is infinite, but the visual mesh is finite.
  // To prevent the user from seeing the edge of the world, we move the ground
  // to follow the camera position on every frame.
  useFrame(({ camera }) => {
    api.position.set(camera.position.x, -0.5, camera.position.z);
  });

  return (
    <mesh ref={ref} onPointerDown={handleClickGround}>
      <planeGeometry attach="geometry" args={[200, 200]} />
      <meshStandardMaterial attach="material" color="lightgray" />
    </mesh>
  );
}
