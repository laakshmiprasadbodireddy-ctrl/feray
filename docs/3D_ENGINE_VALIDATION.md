# 3D Engine Validation Report — The Moonlight Interiors

## 1. Structural & Architectural Audit Fixes Applied (`VillaArchitecture.tsx`)
- **Double-Height Foyer & Pivot Door Coherence:** Confirmed the `4.6m` tall walnut pivot door (`Y: 0.18..4.78`) sits cleanly inside the `7.4m` double-height foyer portal with a `2.3m` glass transom above (`Y: 4.95..7.25`), never intersecting a `3.6m` ceiling.
- **Mezzanine Slab Void Alignment Fix:** Corrected the initial mezzanine floor slab overlap (`[5.6, 3.85, -4.4]`) so the rear mezzanine slab sits strictly behind `Z = -2.2` (`X: -3.2..11.8`), leaving both the **Foyer void** (`X: -3.2..3.2, Z: -2.2..5.0`) and **Living Great Room void** (`X: 5.2..11.8, Z: -2.2..4.5`) unobstructed up to `Y = 7.4m`.
- **Staircase & Sky Terrace Continuity:** Added an East Mezzanine Gallery Walkway (`X: 3.2..5.2, Z: -2.2..4.5`) with frameless glass guardrails connecting the floating walnut staircase landing (`Z = -2.2, Y = 3.85`) to the cantilevered Sky Terrace (`Z = 4.5..6.8`).
- **Camera Waypoint Clearance:** Updated `living` and `lounge` waypoints in `src/lib/villa-data.ts` so smooth camera transitions do not pass through the mezzanine bridge or balustrades.

## 2. Interactive Capabilities Verified in Code
- **Dollhouse Overview Mode:** Lifts the cantilevered roof slab and positions an isometric camera (`[18.5, 16.5, 22.0]`) with clickable room pins across both floors.
- **Live Material Customizer:** Switches kitchen island countertops (`Calacatta`, `Quartz`, `Granite`) and cabinetry (`Walnut`, `Ivory`, `Charcoal`) in real time.
- **Day / Moonlight Lighting:** Interpolates sky shader dome, directional sun/moon shadows, and `2700K` interior/soffit/pool emissive lighting.
- **HQ / Lite 3D Toggle & WebGL Error Boundary:** Allows reduced DPR/shadow rendering on mobile devices and graceful fallback photography when WebGL is unavailable.

## 3. Asset Transparency & Remaining Limitation
- **Current 3D Geometry:** Built with **procedural Three.js architectural geometry and procedural `CanvasTexture` PBR maps**, NOT Blender-exported photorealistic `.glb` meshes. The UI explicitly labels this as an *Interactive 3D Spatial Concept · Procedural Architectural Proxy (Blender GLB Pipeline Ready)*.
- **GLB Upgrade Path:** `SceneAsset` models and `/api/admin/uploads` (`.glb` magic-byte verified) are ready to load external compressed `.glb` / Draco / KTX2 models without changing navigation or hotspot APIs.
