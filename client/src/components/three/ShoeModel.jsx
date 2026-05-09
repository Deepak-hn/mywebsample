import { Float, useGLTF } from '@react-three/drei';

export default function ShoeModel({ modelPath }) {
  try {
    const { scene } = useGLTF(modelPath);
    return (
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        <primitive
          object={scene}
          scale={2.4}
          position={[0, -0.9, 0]}
          rotation={[0.15, 0.7, -0.12]}
        />
      </Float>
    );
  } catch {
    // fallback abstract shape
    return (
      <mesh rotation={[0.2, 0.7, -0.2]}>
        <torusKnotGeometry args={[1, 0.28, 128, 16]} />
        <meshStandardMaterial color="#f08d49" metalness={0.15} roughness={0.35} />
      </mesh>
    );
  }
}