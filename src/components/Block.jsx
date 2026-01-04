import { useBox } from "@react-three/cannon";
import * as textures from "@textures";
import { useState } from "react";
import { useStore } from "@hooks/useStore";

export const Block = ({ id, pos, texture }) => {
  const [isHovered, setIsHovered] = useState(false);

  const removeBlock = useStore((state) => state.removeBlock);

  const [ref] = useBox(() => ({
    position: pos,
    type: "Static",
  }));

  const activeTexture = textures[texture + "Texture"];

  const handleClickBlock = (e) => {
    e.stopPropagation();

    // Left click removes block
    if (e.button === 0) {
      removeBlock(id);
    }
  };

  return (
    <mesh
      ref={ref}
      onPointerMove={(e) => {
        e.stopPropagation();
        setIsHovered(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setIsHovered(false);
      }}
      onPointerDown={handleClickBlock}
    >
      <boxGeometry attach="geometry" />
      <meshStandardMaterial
        color={isHovered ? "darkgrey" : "white"}
        transparent
        map={activeTexture}
        attach="material"
      />
    </mesh>
  );
};
