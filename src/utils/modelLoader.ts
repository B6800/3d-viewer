
import * as THREE from 'three';

import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';

import type { LoadedModel } from '../types/model';

export async function loadModel(
    file: File
): Promise<LoadedModel> {

    const extension = file.name
        .split('.')
        .pop()
        ?.toLowerCase();

    let object: THREE.Object3D;

    // Prevent excessively large uploads
    if (file.size > 50 * 1024 * 1024) {
        throw new Error('Maximum file size is 50 MB.');
    }

    if (extension === 'stl') {

        const buffer = await file.arrayBuffer();

        const loader = new STLLoader();

        const geometry = loader.parse(buffer);

        geometry.computeVertexNormals();

        object = new THREE.Mesh(
            geometry,
            new THREE.MeshStandardMaterial({
                color: '#2dd4bf',
            })
        );

    } else if (extension === 'obj') {

        const text = await file.text();

        const loader = new OBJLoader();

        object = loader.parse(text);

    } else {

        throw new Error(
            'Unsupported format. Please upload an STL or OBJ file.'
        );

    }

    let vertices = 0;
    let triangles = 0;

    object.traverse((child) => {

        if (child instanceof THREE.Mesh) {

            const geometry = child.geometry;
            const position = geometry.attributes.position;

            if (!position) return;

            vertices += position.count;

            triangles += geometry.index
                ? geometry.index.count / 3
                : position.count / 3;

        }

    });

    if (vertices === 0) {
        throw new Error('The file contains no valid mesh.');
    }

    // Calculate original dimensions
    object.updateMatrixWorld(true);

    const boundingBox = new THREE.Box3()
        .setFromObject(object);

    const size = boundingBox.getSize(
        new THREE.Vector3()
    );

    const center = boundingBox.getCenter(
        new THREE.Vector3()
    );

    const maxDimension = Math.max(
        size.x,
        size.y,
        size.z
    );

    if (
        !Number.isFinite(maxDimension) ||
        maxDimension <= 0
    ) {
        throw new Error('Invalid model dimensions.');
    }

    // Center and normalize the model for display
    const centeredGroup = new THREE.Group();

    centeredGroup.add(object);

    object.position.sub(center);

    centeredGroup.scale.setScalar(
        3 / maxDimension
    );

    return {
        name: file.name,
        format: extension.toUpperCase(),
        object: centeredGroup,

        dimensions: {
            width: size.x,
            height: size.y,
            depth: size.z,
        },

        vertices,
        triangles: Math.floor(triangles),
        fileSize: file.size,
    };
}
