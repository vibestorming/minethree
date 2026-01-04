import { Canvas } from "@react-three/fiber";
import { GameWorld } from "@components/GameWorld";
import { TextureSelector } from "@components/TextureSelector";

function App() {
  return (
    <>
      <Canvas>
        <GameWorld />
      </Canvas>
      <div className="pointer">+</div>
      <TextureSelector />
    </>
  );
}

export default App;
