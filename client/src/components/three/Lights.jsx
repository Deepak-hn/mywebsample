export default function Lights() {
  return (
    <>
      <ambientLight intensity={1.3} />
      <directionalLight position={[4, 6, 5]} intensity={2} />
      <spotLight position={[-4, 8, 3]} intensity={1.8} angle={0.45} penumbra={1} />
    </>
  );
}