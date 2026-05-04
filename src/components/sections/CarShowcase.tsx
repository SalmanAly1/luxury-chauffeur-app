"use client";

import Link from "next/link";
import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function Spinner() {
  return (
    <Html center>
      <div className="flex items-center gap-3 rounded-full border border-[rgba(201,168,76,0.35)] bg-[rgba(0,0,0,0.55)] px-5 py-3 text-xs uppercase tracking-[0.22em] text-[var(--gold)] backdrop-blur">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-[rgba(201,168,76,0.25)] border-t-[var(--gold)]" />
        Loading
      </div>
    </Html>
  );
}

function PlaceholderCar() {
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#111111"),
        metalness: 0.7,
        roughness: 0.25,
        emissive: new THREE.Color("#050505"),
      }),
    [],
  );

  return (
    <group>
      <mesh material={mat} castShadow receiveShadow>
        <torusKnotGeometry args={[1, 0.32, 220, 24]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.55, 0]} receiveShadow>
        <circleGeometry args={[4.5, 64]} />
        <meshStandardMaterial color="#070707" roughness={0.9} metalness={0.05} />
      </mesh>
    </group>
  );
}

function GLBModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

class ModelErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function CarShowcase() {
  const modelUrl = "/assets/models/generic_sport_coupe_car.glb";

  return (
    <section className="bg-[#0a0a0a] py-20">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--gold)]">
            EXPERIENCE LUXURY
          </p>
          <h2 className="font-[var(--font-cormorant)] text-4xl font-semibold text-[var(--text)] md:text-6xl">
            Our Signature Fleet
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text)]/70 md:text-lg">
            Step inside an elevated experience—crafted vehicles, impeccable presentation, and a
            chauffeur-first approach to comfort and discretion. Designed for airport transfers,
            corporate travel, and unforgettable occasions.
          </p>
          <Link
            href="#fleet"
            className="mt-8 inline-flex rounded-full bg-[var(--gold)] px-7 py-3 text-sm uppercase tracking-[0.18em] text-[#0a0a0a] transition-transform duration-300 hover:scale-[1.02]"
          >
            View All Vehicles
          </Link>
          {!modelUrl && (
            <p className="mt-4 text-xs tracking-[0.12em] text-[var(--text)]/50">
              Add your `.glb` model to `public/assets/models/` and set `NEXT_PUBLIC_CAR_MODEL_URL` to
              `/assets/models/&lt;file&gt;.glb`.
            </p>
          )}
        </div>

        <div className="h-[500px] overflow-hidden rounded-3xl border border-[rgba(201,168,76,0.25)] bg-black">
          <Canvas shadows camera={{ position: [2.2, 1.4, 3.2], fov: 40 }}>
            <color attach="background" args={["#000000"]} />
            <ambientLight intensity={0.3} />
            <spotLight
              position={[2, 6, 2]}
              intensity={1.25}
              angle={0.32}
              penumbra={0.9}
              color="#C9A84C"
              castShadow
            />

            <OrbitControls autoRotate autoRotateSpeed={2} enablePan={false} />
            <Environment preset="night" />

            <Suspense fallback={<Spinner />}>
              <ModelErrorBoundary fallback={<PlaceholderCar />}>
                {modelUrl ? <GLBModel url={modelUrl} /> : <PlaceholderCar />}
              </ModelErrorBoundary>
            </Suspense>
          </Canvas>
        </div>
      </div>
    </section>
  );
}

