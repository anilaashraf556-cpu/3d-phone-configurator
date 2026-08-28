import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import "./App.css";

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

export default function App() {
  // Selected phone cover color
  const [color, setColor] = useState("#111827");

  // Screen ON/OFF
  const [screenOn, setScreenOn] = useState(true);

  // Selected screen theme
  const [screenColor, setScreenColor] = useState("#2563eb");

  // Auto rotation
  const [autoRotate, setAutoRotate] = useState(false);

  // Reduced motion support
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    setReducedMotion(mediaQuery.matches);

    const handleChange = () => {
      setReducedMotion(mediaQuery.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div className="app">
      {/* Header */}
      <header>
        <h1>3D Phone Configurator</h1>

        <p>
          Rotate, zoom and customize your phone
        </p>
      </header>

      <main>
        {/* 3D Scene */}
        <div className="scene">
          {reducedMotion ? (
            /* Static fallback */
            <div className="fallback">
              <div className="fallback-phone">
                📱
              </div>

              <h2>Phone Preview</h2>

              <p>
                3D mode is disabled because reduced
                motion is enabled.
              </p>
            </div>
          ) : (
            <Canvas
              camera={{
                position: [0, 0, 8],
                fov: 45,
              }}
            >
              {/* Lighting */}
              <ambientLight intensity={1.5} />

              <directionalLight
                position={[5, 5, 5]}
                intensity={3}
              />

              {/* Phone */}
              <Phone
                color={color}
                screenOn={screenOn}
                screenColor={screenColor}
              />

              {/* Rotation and zoom */}
              <OrbitControls
                enablePan={false}
                autoRotate={autoRotate}
                autoRotateSpeed={2}
              />
            </Canvas>
          )}
        </div>

        {/* Configuration panel */}
        <aside>
          <h2>Customize</h2>

          {/* Phone color */}
          <p>Phone Color</p>

          <div className="colors">
            <button
              className="black"
              onClick={() => setColor("#111827")}
              aria-label="Black phone"
              title="Black"
            />

            <button
              className="silver"
              onClick={() => setColor("#cbd5e1")}
              aria-label="Silver phone"
              title="Silver"
            />

            <button
              className="blue"
              onClick={() => setColor("#2563eb")}
              aria-label="Blue phone"
              title="Blue"
            />

            <button
              className="gold"
              onClick={() => setColor("#d4a017")}
              aria-label="Gold phone"
              title="Gold"
            />
          </div>

          {/* Screen */}
          <p>Screen</p>

          <button
            className="control-button"
            onClick={() => setScreenOn(!screenOn)}
          >
            {screenOn
              ? "Turn Screen Off"
              : "Turn Screen On"}
          </button>

          {/* Screen themes */}
          {screenOn && (
            <>
              <p>Screen Theme</p>

              <div className="screen-colors">
                <button
                  onClick={() =>
                    setScreenColor("#2563eb")
                  }
                  style={{
                    background: "#2563eb",
                  }}
                  aria-label="Blue screen"
                  title="Blue"
                />

                <button
                  onClick={() =>
                    setScreenColor("#22c55e")
                  }
                  style={{
                    background: "#22c55e",
                  }}
                  aria-label="Green screen"
                  title="Green"
                />

                <button
                  onClick={() =>
                    setScreenColor("#a855f7")
                  }
                  style={{
                    background: "#a855f7",
                  }}
                  aria-label="Purple screen"
                  title="Purple"
                />
              </div>
            </>
          )}

          {/* Auto rotation */}
          <p>Rotation</p>

          <button
            className="control-button"
            onClick={() =>
              setAutoRotate(!autoRotate)
            }
          >
            {autoRotate
              ? "Stop Auto Rotate"
              : "Start Auto Rotate"}
          </button>

          {/* Instructions */}
          <div className="hint">
            <strong>Controls</strong>

            <br />

            🖱️ Drag → Rotate

            <br />

            🔍 Scroll → Zoom

            <br />

            📱 Touch → Rotate & Zoom

            <br />

            💡 Screen Off → Grey Cover
          </div>
        </aside>
      </main>
    </div>
  );
}