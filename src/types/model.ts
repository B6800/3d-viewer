
import type { Object3D } from 'three';

export interface ModelDimensions {
    width: number;
    height: number;
    depth: number;
}

export interface LoadedModel {
    name: string;
    format: string;
    object: Object3D;
    dimensions: ModelDimensions;
    vertices: number;
    triangles: number;
    fileSize: number;
}

export interface ModelSettings {
    color: string;
    wireframe: boolean;
    scale: number;
}
