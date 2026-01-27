import { create } from "zustand";
import { nanoid } from "nanoid";

const getLocalStorage = (key) => JSON.parse(window.localStorage.getItem(key));
const setLocalStorage = (key, value) =>
  window.localStorage.setItem(key, JSON.stringify(value));

// Mutable variable to track player position without triggering re-renders
let playerPosition = getLocalStorage("player") || [0, 1, 0];

export const setPlayerPosition = (pos) => {
  playerPosition = pos;
};

export const useStore = create((set) => ({
  texture: "dirt",
  blocks: getLocalStorage("world") || [],
  playerStartPos: playerPosition,
  addBlock: (x, y, z) => {
    set((state) => {
      const newBlocks = [
        ...state.blocks,
        {
          id: nanoid(),
          pos: [x, y, z],
          texture: state.texture,
        },
      ];
      setLocalStorage("world", newBlocks);
      setLocalStorage("player", playerPosition);
      return {
        blocks: newBlocks,
      };
    });
  },
  removeBlock: (id) => {
    set((state) => {
      const newBlocks = state.blocks.filter((block) => {
        return block.id != id;
      });
      setLocalStorage("world", newBlocks);
      setLocalStorage("player", playerPosition);
      return {
        blocks: newBlocks,
      };
    });
  },
  setTexture: (texture) => {
    set(() => ({ texture }));
  },
  saveWorld: () => {
    set((state) => {
      setLocalStorage("world", state.blocks);
      setLocalStorage("player", playerPosition);
      return state;
    });
  },
  resetWorld: () => {
    set(() => {
      setLocalStorage("world", []);
      setLocalStorage("player", [0, 1, 0]);
      playerPosition = [0, 1, 0];
      return {
        blocks: [],
      };
    });
  },
}));
