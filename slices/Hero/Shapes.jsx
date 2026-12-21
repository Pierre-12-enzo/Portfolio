"use client"

import * as THREE from "three"
import { Canvas } from "@react-three/fiber"
import { ContactShadows, Float, Environment } from "@react-three/drei"
import { Suspense, useRef, useState, useMemo} from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(useGSAP);

export default function Shapes() {
    return (
        <div className="row-span-1 row-start-1 -mt-9 aspect-square md:col-span-1 md:col-start-2 md:mt-0">
            <Canvas className="z-0" shadows gl={{ antialias: false }} dpr={[1, 1.5]}
                camera={{ position: [0, 0, 25], fov: 30, near: 1, far: 40 }}>
                <Suspense fallback={null}>
                    <Geometries />
                    <ContactShadows position={[0, -3.5, 0]} opacity={0.65} scale={40} blur={1} far={10} />
                    <Environment preset="studio" />
                </Suspense>
            </Canvas>
        </div>
    )
}

const Geometries = () => {
    // Memoized so geometry/material references stay stable across renders.
    const geometries = useMemo(() => [
        {
            position: [0, 0, 0],
            r: 0.3,
            geometry: new THREE.IcosahedronGeometry(3), //Gem
        },
        {
            position: [1, -0.75, 4],
            r: 0.4,
            geometry: new THREE.CapsuleGeometry(0.5, 1.6, 2, 16), // Pill
        },
        {
            position: [-1.4, 2, -4],
            r: 0.6,
            geometry: new THREE.DodecahedronGeometry(1.5),  //Football
        },
        {
            position: [-0.8, -0.75, 5],
            r: 0.5,
            geometry: new THREE.TorusGeometry(1, 0.3, 100, 16), //Torus Knot
        },
        {
            position: [1.6, 1.6, -4],
            r: 0.7,
            geometry: new THREE.OctahedronGeometry(1.5), //Diamond
        },
    ], [])

    const materials = useMemo(() => [
        new THREE.MeshNormalMaterial(),
        new THREE.MeshStandardMaterial({ color: '#9b59b6', roughness: 0, metalness: 1 }),
        new THREE.MeshStandardMaterial({ color: '#3498db', roughness: 0.5, metalness: 0.1 }),
        new THREE.MeshStandardMaterial({ color: '#e74c3c', roughness: 0.75, metalness: 0 }),
        new THREE.MeshStandardMaterial({ color: '#9b59b6', roughness: 0.5, metalness: 0.5 }),
        new THREE.MeshStandardMaterial({ color: '#e67e22', roughness: 0.1, metalness: 0 }),
        new THREE.MeshBasicMaterial({ color: '#8e44ad', roughness: 0.1, metalness: 0  })
    ], [])
    return geometries.map(({ position, r, geometry }) => (
        <Geometry
            key={position.join(",")}
            position={position.map((p) => p * 2)}
            geometry={geometry}
            materials={materials}
            r={r}
        />
    ))
}

const Geometry = ({ r, position, geometry, materials }) => {
    const meshRef = useRef()

    // Material lives in React state so React Three Fiber keeps owning/rendering it.
    // Picking from the stable `materials` array always yields a valid material.
    const [material, setMaterial] = useState(() =>
        materials[Math.floor(Math.random() * materials.length)]
    )

    function handleClick(e) {
        const mesh = e.object

        gsap.to(mesh.rotation, {
            x: `+=${gsap.utils.random(0, 3)}`,
            y: `+=${gsap.utils.random(0, 3)}`,
            z: `+=${gsap.utils.random(0, 3)}`,
            duration: 1.3,
            ease: "elastic.out(1, 0.5)",
            yoyo: true,
        })

        // Declarative swap via state — never mutate mesh.material directly.
        setMaterial(materials[Math.floor(Math.random() * materials.length)])
    }

    const handlePointerOver = () => {
        document.body.style.cursor = "pointer"
    }

    const handlePointerOut = () => {
        document.body.style.cursor = "default"
    }

    useGSAP(() => {
        gsap.from(meshRef.current.scale, {
            x: 0,
            y: 0,
            z: 0,
            duration: 1.5,
            ease: "elastic.out(1, 0.5)",
            delay: 0.5,
        });

        

    }, { scope: meshRef });


   

    return (
        <group position={position} ref={meshRef}>
            <Float speed={5 * r} rotationIntensity={6 * r} floatIntensity={5 * r}>
                <mesh
                    geometry={geometry}
                    material={material}
                    onClick={handleClick}
                    onPointerOver={handlePointerOver}
                    onPointerOut={handlePointerOut}
                    frustumCulled={false}
                />
            </Float>
        </group>
    )
}
