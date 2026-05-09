import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ShoeModel from './ShoeModel';
import Lights from './Lights';

export default function MiniShoeCanvas() {
  return (
    <div className="mini-shoe-canvas">
      <Canvas camera={{ position: [0, 0.6, 3.6], fov: 36 }}>
        <Lights />
        <group scale={1.2} position={[0, -0.5, 0]}>
          <ShoeModel modelPath="/src/assets/models/real-shoe.glb" />
        </group>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.2}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2.1}
        />
      </Canvas>
    </div>
  );
}