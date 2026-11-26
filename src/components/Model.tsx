import '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

import type {
    LoadedModel,
    ModelSettings,
} from '../types/model';

interface ModelProps {
    model: LoadedModel | null;
    settings: ModelSettings;
}

export default function Model({
                                  model,
                                  settings,
                              }: ModelProps) {

    const material = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#2dd4bf',
                roughness: 0.45,
                metalness: 0.15,
                side: THREE.DoubleSide,
            }),
        []
    );

    useEffect(() => {

        material.color.set(settings.color);
        material.wireframe = settings.wireframe;

    }, [material, settings.color, settings.wireframe]);

    useEffect(() => {

        if (!model) return;

        model.object.traverse((child) => {

            if (child instanceof THREE.Mesh) {
                child.material = material;
            }

        });

    }, [model, material]);

    useEffect(() => {

        return () => {
            material.dispose();
        };

    }, [material]);

    return (
        <group scale={settings.scale}>

            {model ? (

                <primitive object={model.object} />

            ) : (

                <mesh>
                    <torusKnotGeometry
                        args={[1, 0.3, 128, 32]}
                    />

                    <meshStandardMaterial
                        color={settings.color}
                        wireframe={settings.wireframe}
                        roughness={0.45}
                        metalness={0.15}
                    />
                </mesh>

            )}

        </group>
    );
}
