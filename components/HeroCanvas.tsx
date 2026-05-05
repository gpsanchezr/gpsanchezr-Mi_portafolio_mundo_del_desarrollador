'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { useRef } from 'react';

type BallProps = {
    position: [number, number, number];
};

function Ball(props: BallProps) {
    const mesh = useRef<THREE.Mesh>(null!);

    useFrame((state, delta) => {
        mesh.current.rotation.x += delta;
        mesh.current.rotation.y += delta * 0.5;
    });

    return (
        <Sphere ref={mesh} args={[1, 32, 32]} {...props}>
            <MeshDistortMaterial
                color="#10b981"
                distort={0.4}
                speed={2}
                roughness={0}
            />
        </Sphere>
    );
}

export default function HeroCanvas() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 60 }}
                gl={{ preserveDrawingBuffer: true, antialias: true }}
            >
                <ambientLight intensity={0.3} />
                <pointLight position={[10, 10, 10]} color="#fbbf24" />
                <Ball position={[-3, 0, 0]} />
                <Ball position={[3, 0, 0]} />
                <Ball position={[0, -2, 0]} />
                <Ball position={[0, 3, -2]} />
                <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} autoRotate autoRotateSpeed={1} />
            </Canvas>
        </div>
    );
}

