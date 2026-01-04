import { useFrame } from "@react-three/fiber";
import { Sky, Stars } from "@react-three/drei";
import { Physics } from "@react-three/cannon";
import { Ground } from "@components/Ground";
import { Camera } from "@components/Camera";
import { Player } from "@components/Player";
import { Moon } from "@components/Moon";
import { useRef } from "react";
import { Blocks } from "@components/Blocks";

const GAME_SPEED = 24; // 1 real hour = 24 game hours

export function GameWorld() {
  const skyRef = useRef();
  const moonRef = useRef();
  const starsRef = useRef();
  const ambientRef = useRef();

  useFrame(({ camera }) => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();
    const time =
      ((hours + minutes / 60 + seconds / 3600 + milliseconds / 3600000) *
        GAME_SPEED) %
      24;

    // Map time (0-24) to angle (0-2PI). Noon (12) is PI.
    const theta = (time / 24) * 2 * Math.PI;
    const radius = 100;
    const sunX = Math.sin(theta) * radius;
    const sunY = -Math.cos(theta) * radius;

    // Update Sky (Sun)
    if (skyRef.current) {
      skyRef.current.material.uniforms.sunPosition.value.set(sunX, sunY, 20);
    }

    const moonTheta = theta + Math.PI;
    const moonX = Math.sin(moonTheta) * radius;
    const moonY = -Math.cos(moonTheta) * radius;

    // Update Moon
    if (moonRef.current) {
      moonRef.current.position.set(moonX, moonY, 20);
    }

    // Update Light
    if (ambientRef.current) {
      ambientRef.current.intensity = Math.max(
        0.1,
        Math.min(0.6, sunY / radius)
      );
    }

    // Update Stars (fade out by factor multiplier)
    if (starsRef.current) {
      // Move stars with camera
      starsRef.current.position.copy(camera.position);

      // Calculate star intensity based on sun height.
      // Starts appearing at y=20 and reaches full intensity at y=-20.
      const starIntensity = Math.max(0, Math.min(1, (20 - sunY) / 40));
      starsRef.current.visible = starIntensity > 0.5;
    }
  });

  return (
    <>
      <Sky ref={skyRef} />
      <Moon ref={moonRef} />
      <Stars
        ref={starsRef}
        radius={100}
        depth={100}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={0.25}
      />
      <ambientLight ref={ambientRef} />
      <Camera />
      <Physics>
        <Blocks />
        <Player />
        <Ground />
      </Physics>
    </>
  );
}
