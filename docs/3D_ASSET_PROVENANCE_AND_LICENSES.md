# 3D Asset Provenance & Licenses (`HQ-MI-003`)

## 1. 3D Geometry & Material Textures
- **All 3D Meshes (`src/components/villa/*`):** 100% original procedural Three.js / React Three Fiber geometry authored specifically for The Moonlight Interiors. Zero third-party unlicensed `.glb`, `.obj`, or `.fbx` models are bundled.
- **All 3D Surface Maps (`src/components/villa/materials.ts`):** 100% procedurally generated at runtime via HTML5 Canvas (`travertine`, `travertineBump`, `marble`, `walnut`, `walnutBump`, `oak`, `boucle`, `tileGrid`) — zero third-party texture pack licensing dependencies.
- **Shader Programs (`src/components/villa/VillaLighting.tsx`):** Custom GLSL atmospheric twilight/evening/day sky dome shader authored in-repo.

## 2. Photography Assets (`public/images/villa/`)
- The architectural render images staged in `public/images/villa/` were provided directly by the project owner during specification intake for concept showcase templates. Before public commercial launch, replace template photography with verified company-owned or explicitly licensed project photography via the Admin CMS (`/api/admin/uploads`).

## 3. Open-Source Libraries
- `three` (MIT), `@react-three/fiber` (MIT), `@react-three/drei` (MIT), `gsap` (Standard License), `lucide-react` (ISC), `next` (MIT), `prisma` (Apache-2.0), `@noble/hashes` (MIT).
