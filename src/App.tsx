import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";
import "./App.css";

const PhoneScene = lazy(() => import("./PhoneScene"));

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

        <p>Rotate, zoom and customize your phone</p>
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
            <Suspense
              fallback={
                <div className="fallback">
                  <div className="fallback-phone">
                    📱
                  </div>

                  <h2>Loading 3D Preview...</h2>

                  <p>
                    Please wait while the phone preview
                    loads.
                  </p>
                </div>
              }
            >
              <PhoneScene
                color={color}
                screenOn={screenOn}
                screenColor={screenColor}
                autoRotate={autoRotate}
              />
            </Suspense>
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