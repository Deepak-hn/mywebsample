import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import ShoeModel from './ShoeModel';
import Lights from './Lights';

export default function ShoeCanvas({ product }) {
  return (
    <div className="shoe-canvas-wrap">
      <Canvas camera={{ position: [0, 1.2, 4.8], fov: 40 }}>
        <Suspense fallback={null}>
          <Lights />
          <ShoeModel modelPath={product?.image || '/src/assets/models/shoe.glb'} />
          <Environment preset="city" />
          <OrbitControls enablePan={false} maxDistance={6} minDistance={3.2} />
        </Suspense>
      </Canvas>
    </div>
  );
}