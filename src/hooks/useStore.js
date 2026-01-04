import { create } from "zustand";
import { nanoid } from "nanoid";

export const useStore = create((set) => ({
  texture: "dirt",
  blocks: [
    { id: nanoid(), pos: [2, 0, 2], texture: "dirt" },
    { id: nanoid(), pos: [2, 0, 1], texture: "dirt" },
    { id: nanoid(), pos: [2, 1, 1], texture: "dirt" },

    { id: nanoid(), pos: [2, 0, 0], texture: "dirt" },
    { id: nanoid(), pos: [2, 1, 0], texture: "dirt" },
    { id: nanoid(), pos: [2, 2, 0], texture: "dirt" },
  ],
  addBlock: (x, y, z) => {
    set((state) => ({
      blocks: [
        ...state.blocks,
        {
          id: nanoid(),
          pos: [x, y, z],
          texture: state.texture,
        },
      ],
    }));
  },
  removeBlock: (id) => {
    set((state) => ({
      blocks: state.blocks.filter((block) => {
        return block.id != id;
      }),
    }));
  },
  setTexture: () => {},
  saveWorld: () => {},
  resetWorld: () => {},
}));
