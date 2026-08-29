import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Phone({
  color,
  screenOn,
  screenColor,
}: {
  color: string;
  screenOn: boolean;
  screenColor: string;
}) {
  return (
    <group>
      {/* Phone body / cover */}
      <mesh>
        <boxGeometry args={[2.8, 5.6, 0.35]} />
        <meshStandardMaterial
          color={screenOn ? color : "#808080"}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>

      {/* Phone screen */}
      <mesh position={[0, 0, 0.2]}>
        <boxGeometry args={[2.45, 5.05, 0.08]} />
        <meshStandardMaterial
          color={screenOn ? screenColor : "#050505"}
          emissive={screenOn ? screenColor : "#000000"}
          emissiveIntensity={screenOn ? 0.25 : 0}
        />
      </mesh>

      {/* Camera module */}
      <mesh position={[0, 2.05, 0.25]}>
        <boxGeometry args={[0.65, 0.65, 0.08]} />
        <meshStandardMaterial color="#050505" />
      </mesh>

      {/* Camera lens 1 */}
      <mesh position={[-0.15, 2.15, 0.31]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial
          color="#2563eb"
          metalness={0.8}
        />
      </mesh>

      {/* Camera lens 2 */}
      <mesh position={[0.15, 2.15, 0.31]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial
          color="#2563eb"
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}

export default function PhoneScene({
  color,
  screenOn,
  screenColor,
  autoRotate,
}: {
  color: string;
  screenOn: boolean;
  screenColor: string;
  autoRotate: boolean;
}) {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 45,
      }}
    >
      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <Phone
        color={color}
        screenOn={screenOn}
        screenColor={screenColor}
      />

      <OrbitControls
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={2}
      />
    </Canvas>
  );
}