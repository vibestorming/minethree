import { useStore } from "@hooks/useStore";
import { useKeyboard } from "@hooks/useKeyboard";
import { useEffect } from "react";

import * as images from "@textures/images";

export const TextureSelector = () => {
  const activeTexture = useStore((state) => state.texture);
  const setTexture = useStore((state) => state.setTexture);

  const {
    dirt,
    oakLog,
    oakPlanks,
    cobblestone,
    stoneBricks,
    bricks,
    sand,
    glass,
    snow,
  } = useKeyboard();

  const textures = {
    dirt,
    oakLog,
    oakPlanks,
    cobblestone,
    stoneBricks,
    bricks,
    sand,
    glass,
    snow,
  };

  useEffect(() => {
    const selectedTexture = Object.entries(textures).find(
      ([texture, isEnabled]) => isEnabled
    );

    if (selectedTexture) {
      const [textureName] = selectedTexture;
      setTexture(textureName);
      console.log(selectedTexture);
    }
  }, [
    dirt,
    oakLog,
    oakPlanks,
    cobblestone,
    stoneBricks,
    bricks,
    sand,
    glass,
    snow,
  ]);

  return (
    <div className="texture-selector">
      {Object.entries(textures).map(([textureName]) => {
        return (
          <img
            key={textureName}
            src={images[textureName + "Img"]}
            alt={textureName}
            className={activeTexture === textureName ? "active" : ""}
          />
        );
      })}
    </div>
  );
};
