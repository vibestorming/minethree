import { usePlane } from "@react-three/cannon";

export function Ground() {
  const [ref, api] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.5, 0],
  }));

  return (
    <mesh ref={ref}>
      <planeGeometry attach="geometry" args={[1000, 1000]} />
      <meshStandardMaterial attach="material" color="lightgray" />
    </mesh>
  );
}
