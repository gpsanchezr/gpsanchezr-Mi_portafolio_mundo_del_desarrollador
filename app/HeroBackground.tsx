'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';

function Scene() {
    return (
        <>
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} />
            <Sphere args={[1.5, 32, 32]} position={[-2.5, 0, 0]}>
                <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.2} />
            </Sphere>
            <Sphere args={[1.2, 32, 32]} position={[2.5, 0, 0]}>
                <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.2} />
            </Sphere>
            <Sphere args={[1, 32, 32]} position={[0, 1.5, -1]}>
                <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.2} />
            </Sphere>
            <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        </>
    );
}

export default function HeroBackground() {
    return (
        <div className="fixed inset-0 -z-10">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <Scene />
            </Canvas>
        </div>
    );
}

