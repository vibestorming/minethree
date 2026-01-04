import { useStore } from "@hooks/useStore";
import { Block } from "@components/Block";

export const Blocks = () => {
  const blocks = useStore((state) => state.blocks);

  return blocks.map(({ id, pos, texture }) => {
    return <Block key={id} id={id} pos={pos} texture={texture} />;
  });
};
