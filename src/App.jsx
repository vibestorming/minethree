import { Canvas } from "@react-three/fiber";
import { GameWorld } from "@components/GameWorld";

function App() {
  return (
    <>
      <Canvas>
        <GameWorld />
      </Canvas>
      <div className="pointer">+</div>
    </>
  );
}

export default App;
