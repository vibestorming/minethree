import { useEffect, useState } from "react";

const ACTIONS_KEYBOARD_MAP = {
  KeyW: "moveForward",
  KeyS: "moveBackward",
  KeyA: "moveLeft",
  KeyD: "moveRight",
  Space: "jump",
  ShiftLeft: "run",
  KeyR: "resetWorld",
  Digit1: "dirt",
  Digit2: "oakLog",
  Digit3: "oakPlanks",
  Digit4: "cobblestone",
  Digit5: "stoneBricks",
  Digit6: "bricks",
  Digit7: "sand",
  Digit8: "glass",
  Digit9: "snow",
};

export const useKeyboard = () => {
  const [actions, setActions] = useState({
    moveForward: false,
    moveBackward: false,
    moveLeft: false,
    moveRight: false,
    jump: false,
    run: false,
    dirt: false,
    oakLog: false,
    oakPlanks: false,
    cobblestone: false,
    stoneBricks: false,
    bricks: false,
    sand: false,
    glass: false,
    snow: false,
    resetWorld: false,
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
