'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const zones = [
    { color: '#7dd3fc', position: [-4.2, 0.35, 2.5] },
    { color: '#34d399', position: [3.9, 0.35, -1.1] },
    { color: '#fbbf24', position: [-3.6, 0.35, -4.5] },
    { color: '#f472b6', position: [3.7, 0.35, -8.1] },
] as const;

function getScrollProgress() {
    if (typeof window === 'undefined') return 0;

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    return scrollable <= 0 ? 0 : window.scrollY / scrollable;
}

function Wheel({ x }: { x: number }) {
    const wheel = useRef<THREE.Group>(null);

    useFrame((_, delta) => {
        if (wheel.current) {
            wheel.current.rotation.z -= delta * 4;
        }
    });

    return (
        <group ref={wheel} position={[x, 0.45, 0]}>
            <mesh castShadow>
                <torusGeometry args={[0.42, 0.055, 12, 36]} />
                <meshStandardMaterial color="#101418" roughness={0.45} />
            </mesh>
            <mesh castShadow>
                <torusGeometry args={[0.22, 0.018, 8, 28]} />
                <meshStandardMaterial color="#f8fafc" metalness={0.25} roughness={0.35} />
            </mesh>
            {Array.from({ length: 8 }).map((_, index) => (
                <mesh key={index} rotation={[0, 0, (Math.PI / 8) * index]} castShadow>
                    <boxGeometry args={[0.82, 0.014, 0.014]} />
                    <meshStandardMaterial color="#dbeafe" roughness={0.4} />
                </mesh>
            ))}
        </group>
    );
}

function Bicycle() {
    const bike = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!bike.current) return;

        const progress = getScrollProgress();
        bike.current.position.x = THREE.MathUtils.lerp(bike.current.position.x, Math.sin(progress * Math.PI * 2) * 0.9, 0.05);
        bike.current.rotation.y = THREE.MathUtils.lerp(bike.current.rotation.y, state.pointer.x * 0.12, 0.05);
    });

    return (
        <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.08}>
            <group ref={bike} position={[0, 0.18, 1.7]} scale={1.25}>
                <Wheel x={-0.72} />
                <Wheel x={0.72} />
                <mesh position={[0, 0.9, 0]} rotation={[0, 0, -0.2]} castShadow>
                    <boxGeometry args={[1.5, 0.09, 0.08]} />
                    <meshStandardMaterial color="#34d399" emissive="#064e3b" emissiveIntensity={0.35} />
                </mesh>
                <mesh position={[-0.3, 0.78, 0]} rotation={[0, 0, 0.8]} castShadow>
                    <boxGeometry args={[1.05, 0.08, 0.08]} />
                    <meshStandardMaterial color="#fbbf24" emissive="#713f12" emissiveIntensity={0.3} />
                </mesh>
                <mesh position={[0.38, 0.78, 0]} rotation={[0, 0, -0.78]} castShadow>
                    <boxGeometry args={[1.05, 0.08, 0.08]} />
                    <meshStandardMaterial color="#fbbf24" emissive="#713f12" emissiveIntensity={0.3} />
                </mesh>
                <mesh position={[0, 1.17, 0]} castShadow>
                    <boxGeometry args={[0.48, 0.08, 0.2]} />
                    <meshStandardMaterial color="#f8fafc" roughness={0.32} />
                </mesh>
                <mesh position={[0.95, 1.12, 0]} rotation={[0, 0, -0.35]} castShadow>
                    <boxGeometry args={[0.68, 0.07, 0.07]} />
                    <meshStandardMaterial color="#e0f2fe" />
                </mesh>
            </group>
        </Float>
    );
}

function Road() {
    const dashes = useMemo(() => Array.from({ length: 18 }, (_, index) => index), []);

    return (
        <group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[18, 26]} />
                <meshStandardMaterial color="#25573f" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.012, -3.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[3.7, 24]} />
                <meshStandardMaterial color="#1f2937" roughness={0.75} />
            </mesh>
            {dashes.map((dash) => (
                <mesh key={dash} position={[0, 0.035, 7 - dash * 1.25]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[0.16, 0.58]} />
                    <meshStandardMaterial color="#fef3c7" roughness={0.4} />
                </mesh>
            ))}
        </group>
    );
}

function ZoneSign({ color, position }: (typeof zones)[number]) {
    return (
        <group position={position}>
            <mesh position={[0, 0.6, 0]} castShadow>
                <boxGeometry args={[0.08, 1.2, 0.08]} />
                <meshStandardMaterial color="#1f2937" roughness={0.6} />
            </mesh>
            <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.08}>
                <mesh position={[0, 1.35, 0]} castShadow>
                    <boxGeometry args={[1.45, 0.55, 0.12]} />
                    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.28} roughness={0.42} />
                </mesh>
                <mesh position={[-0.35, 1.35, 0.08]} castShadow>
                    <boxGeometry args={[0.18, 0.18, 0.035]} />
                    <meshStandardMaterial color="#111827" roughness={0.4} />
                </mesh>
                <mesh position={[0, 1.35, 0.08]} castShadow>
                    <boxGeometry args={[0.18, 0.18, 0.035]} />
                    <meshStandardMaterial color="#111827" roughness={0.4} />
                </mesh>
                <mesh position={[0.35, 1.35, 0.08]} castShadow>
                    <boxGeometry args={[0.18, 0.18, 0.035]} />
                    <meshStandardMaterial color="#111827" roughness={0.4} />
                </mesh>
            </Float>
        </group>
    );
}

function CityBlocks() {
    const blocks = useMemo(
        () => [
            [-6.4, 0.5, 4.1, 0.9, 1.0, 0.9, '#60a5fa'],
            [5.8, 0.75, 3.2, 0.8, 1.5, 1.0, '#f472b6'],
            [-5.3, 0.6, -1.7, 1.1, 1.2, 0.9, '#a78bfa'],
            [5.5, 0.45, -3.8, 1.2, 0.9, 0.8, '#34d399'],
            [-6.1, 0.8, -7.1, 0.9, 1.6, 1.0, '#fbbf24'],
            [5.9, 0.65, -9.2, 1.0, 1.3, 0.9, '#22d3ee'],
        ],
        []
    );

    return (
        <group>
            {blocks.map(([x, y, z, width, height, depth, color], index) => (
                <mesh key={index} position={[x as number, y as number, z as number]} castShadow receiveShadow>
                    <boxGeometry args={[width as number, height as number, depth as number]} />
                    <meshStandardMaterial color={color as string} emissive={color as string} emissiveIntensity={0.08} roughness={0.64} />
                </mesh>
            ))}
        </group>
    );
}

function Scene() {
    const cameraRig = useRef<THREE.Group>(null);
    const world = useRef<THREE.Group>(null);

    useFrame((state) => {
        const progress = getScrollProgress();

        if (cameraRig.current) {
            cameraRig.current.position.x = THREE.MathUtils.lerp(cameraRig.current.position.x, state.pointer.x * 0.65, 0.035);
            cameraRig.current.position.y = THREE.MathUtils.lerp(cameraRig.current.position.y, state.pointer.y * 0.28, 0.035);
        }

        if (world.current) {
            world.current.position.z = THREE.MathUtils.lerp(world.current.position.z, progress * 8.5, 0.04);
            world.current.rotation.y = THREE.MathUtils.lerp(world.current.rotation.y, state.pointer.x * 0.035, 0.04);
        }
    });

    return (
        <>
            <color attach="background" args={['#9fdcff']} />
            <fog attach="fog" args={['#9fdcff', 8, 24]} />
            <ambientLight intensity={0.55} />
            <directionalLight position={[4, 7, 5]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
            <group ref={cameraRig}>
                <group ref={world}>
                    <Road />
                    <CityBlocks />
                    {zones.map((zone) => (
                        <ZoneSign key={`${zone.color}-${zone.position[2]}`} {...zone} />
                    ))}
                    <Bicycle />
                </group>
            </group>
        </>
    );
}

export default function HeroBackground() {
    return (
        <div className="fixed inset-0 -z-10">
            <Canvas
                shadows
                camera={{ position: [0, 4.2, 8.3], rotation: [-0.48, 0, 0], fov: 46 }}
                gl={{ antialias: true, alpha: false }}
            >
                <Scene />
            </Canvas>
        </div>
    );
}
