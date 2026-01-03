import { useEffect, useState } from "react";

const ACTIONS_KEYBOARD_MAP = {
  KeyW: "moveForward",
  KeyS: "moveBackward",
  KeyA: "moveLeft",
  KeyD: "moveRight",
  Space: "jump",
  ShiftLeft: "run",
  Digit1: "dirtBlock",
  Digit2: "oakLogBlock",
  Digit3: "oakPlantsBlock",
  Digit4: "cobblestoneBlock",
  Digit5: "stoneBricksBlock",
  Digit6: "bricksBlock",
  Digit7: "sandBlock",
  Digit8: "glassBlock",
  Digit9: "snowBlock",
};

export const useKeyboard = () => {
  const [actions, setActions] = useState({
    moveForward: false,
    moveBackward: false,
    moveLeft: false,
    moveRight: false,
    jump: false,
    run: false,
    dirtBlock: false,
    oakLogBlock: false,
    oakPlantsBlock: false,
    cobblestoneBlock: false,
    stoneBricksBlock: false,
    bricksBlock: false,
    sandBlock: false,
    glassBlock: false,
    snowBlock: false,
  });

  useEffect(() => {
    // Listen for keyboard events. If the event code matches one of the defined
    // actions in the map, update the state.

    const handleKeyDown = (e) => {
      const { code } = e;
      const action = ACTIONS_KEYBOARD_MAP[code];
      if (action) {
        setActions((prev) => ({ ...prev, [action]: true }));
      }
    };

    const handleKeyUp = (e) => {
      const { code } = e;
      const action = ACTIONS_KEYBOARD_MAP[code];
      if (action) {
        setActions((prev) => ({ ...prev, [action]: false }));
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return actions;
};
