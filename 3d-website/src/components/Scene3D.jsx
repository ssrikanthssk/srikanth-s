import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function AnimatedObject() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x += delta * 0.25;
    meshRef.current.rotation.y += delta * 0.4;

    meshRef.current.position.y =
      Math.sin(state.clock.elapsedTime) * 0.15;
  });

  return (
    <mesh ref={meshRef} scale={0.8}>
      <icosahedronGeometry args={[1.5, 2]} />

      <meshStandardMaterial
        color="#111111"
        metalness={0.8}
        roughness={0.25}
      />
    </mesh>
  );
}

function Scene3D() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 5],
        fov: 40,
      }}
    >
      <ambientLight intensity={1} />

      <directionalLight
        position={[3, 3, 3]}
        intensity={3}
      />

      <AnimatedObject />
    </Canvas>
  );
}

export default Scene3D;