
import { Canvas } from '@react-three/fiber';

import {
    OrbitControls,
    Grid,
    GizmoHelper,
    GizmoViewport,
} from '@react-three/drei';

import Model from './Model';

import type {
    LoadedModel,
    ModelSettings,
} from '../types/model';

interface ViewerProps {
    model: LoadedModel | null;
    settings: ModelSettings;
    resetKey: number;
}

export default function Viewer({
                                   model,
                                   settings,
                                   resetKey,
                               }: ViewerProps) {

    return (

        <Canvas
            key={resetKey}
            camera={{
                position: [4, 3, 5],
                fov: 45,
                near: 0.1,
                far: 1000,
            }}
            dpr={[1, 2]}
        >

            <color
                attach="background"
                args={['#111827']}
            />

            <ambientLight intensity={0.8} />

            <directionalLight
                position={[5, 5, 5]}
                intensity={2.5}
            />

            <directionalLight
                position={[-5, 2, -5]}
                intensity={1}
            />

            <Model
                model={model}
                settings={settings}
            />

            <Grid
                position={[0, -3.2, 0]}
                args={[20, 20]}
                cellSize={0.5}
                cellColor="#334155"
                sectionSize={2}
                sectionColor="#64748b"
                fadeDistance={30}
                infiniteGrid
            />

            <OrbitControls
                makeDefault
                enableRotate
                enableZoom
                enablePan
                enableDamping
                minDistance={1}
                maxDistance={30}
            />

            <GizmoHelper
                alignment="bottom-right"
                margin={[65, 65]}
            >

                <GizmoViewport
                    axisColors={[
                        '#ef4444',
                        '#22c55e',
                        '#3b82f6',
                    ]}
                    labelColor="white"
                />

            </GizmoHelper>

        </Canvas>

    );
}
