
# MedMesh 3D Viewer

MedMesh is a browser-based 3D model visualization
application inspired by digital medical technology
and CAD workflows.

## Features

- Interactive 3D rendering
- STL and OBJ file support
- Drag-and-drop model uploads
- Camera rotation, zoom and pan
- Solid and wireframe visualization
- Model colour customization
- Model scaling
- Geometry statistics
- Bounding box dimensions
- Responsive user interface
- Client-side file processing

## Technology Stack

- React
- TypeScript
- Three.js
- React Three Fiber
- Drei
- Vite
- Tailwind CSS
- Lucide React

## Installation

Clone the repository and run:

    npm install
    npm run dev

## Production Build

    npm run build
    npm run preview

## Architecture

The application uses reusable React components,
typed model interfaces and a dedicated model
loading utility.

Uploaded files are processed locally in the browser
without being sent to a backend server.

## Limitations

- STL and OBJ geometry only
- No texture or MTL import
- Maximum file size of 50 MB
- Dimensions use original file units
- Not intended for clinical diagnosis or treatment

## Future Improvements

- Point-to-point measurement tools
- Mesh repair
- GLTF and GLB support
- Model export
- Docker deployment
- Automated testing
- CI/CD integration
