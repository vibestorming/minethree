import { useSphere } from "@react-three/cannon";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Vector3 } from "three";
import { useKeyboard } from "@hooks/useKeyboard";
import { useStore, setPlayerPosition } from "@hooks/useStore";

const PLAYER_WALK_SPEED = 5;
const PLAYER_RUN_SPEED = 10;
const PLAYER_JUMP_FORCE = 5;

export const Player = () => {
  const { moveBackward, moveForward, moveLeft, moveRight, jump, run, resetWorld } =
    useKeyboard();

  const { camera } = useThree();
  const resetWorldAction = useStore((state) => state.resetWorld);
  const playerStartPos = useStore((state) => state.playerStartPos);

  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: "Dynamic",
    position: playerStartPos,
  }));

  // Subscribe to the player's position to update the camera position on demand,
  // ensuring the camera follows the player.
  const pos = useRef([0, 0, 0]);
  useEffect(() => {
    api.position.subscribe((p) => {
      pos.current = p;
      setPlayerPosition(p);
    });
  }, [api.position]);

  const velocity = useRef([0, 0, 0]);
  useEffect(() => {
    api.velocity.subscribe((v) => {
      velocity.current = v;
    });
  }, [api.velocity]);

  useEffect(() => {
    if (resetWorld) {
      resetWorldAction();
      api.position.set(0, 1, 0);
      api.velocity.set(0, 0, 0);
    }
  }, [resetWorld, resetWorldAction, api]);

  useFrame(() => {
    camera.position.copy(
      new Vector3(
        pos.current[0], // x
        pos.current[1], // y
        pos.current[2] // z
      )
    );

    const direction = new Vector3();

    const frontVector = new Vector3(
      0,
      0,
      (moveBackward ? 1 : 0) - (moveForward ? 1 : 0)
    );

    const sideVector = new Vector3(
      (moveLeft ? 1 : 0) - (moveRight ? 1 : 0),
      0,
      0
    );

    // Use both vectors, subtract them, normalize the result,
    // and take the camera direction to determine the player direction.
    direction
      .subVectors(frontVector, sideVector)
      .normalize()
      .multiplyScalar(run ? PLAYER_RUN_SPEED : PLAYER_WALK_SPEED)
      .applyEuler(camera.rotation);

    api.velocity.set(direction.x, velocity.current[1], direction.z);

    if (jump && Math.abs(velocity.current[1]) < 0.05) {
      api.velocity.set(
        velocity.current[0],
        PLAYER_JUMP_FORCE,
        velocity.current[2]
      );
    }
  });

  return <mesh ref={ref} />;
};
