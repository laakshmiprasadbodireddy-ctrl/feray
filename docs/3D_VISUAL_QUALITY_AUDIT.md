# 3D Visual Quality Audit (`HQ-MI-003`)

## 1. Placement, Scale & Collision Verification
- **Floor & Slab Integrity:** Ground floor datum at `Y = 0.16m`; First floor structural slab at `Y = 3.85m` (`thickness 0.35m`, top surface `Y = 4.025m`). All first-floor furniture rests at `Y = 4.02–4.03m` with zero floating gaps or floor sinking.
- **Double-Height Void Clearance:** Foyer (`X: -3.2..3.2, Z: -2.2..5.0`) and Living Great Room (`X: 5.2..11.8, Z: -2.2..4.5`) remain completely unobstructed from `Y = 0.16m` to `Y = 7.40m`.
- **Wall Switchboard & Fixture Placement:** Electrical switchboards sit at standard `Y = 1.25–1.38m` clear of wet shower/sink splash zones (`X = -1.08` bathroom dry entry wall; `Z = -1.95` away from kitchen sink).
- **Kitchen Circulation:** `2.4m` clear aisle between the Waterfall Island (`Z = -6.5`) and Rear Tall Pantry (`Z = -8.84`), and `2.5m` clearance to the East Return Counter (`X = 11.2`).

## 2. Lighting & Material Realism
- **Three Lighting Modes:** Smooth shader & light interpolation across **Moonlight Night** (`#0B1222` sky + `2700K` warm interiors), **Golden Evening** (`#D49876` sunset horizon), and **Architectural Day** (`2.35` directional sunlight).
- **Room-Level Switching:** Clicking the toolbar Lightbulb button or any 3D wall switchboard toggles interior illumination between lit (`roomLightsOn = true`) and ambient unlit (`roomLightsOn = false`).
- **Bump & Roughness Contrast:** Added bump maps (`travertineBump`, `walnutBump`), matte fabrics (`roughness: 0.9`), satin timber (`0.42`), polished marble (`0.18`), and brushed champagne brass (`metalness: 0.9, roughness: 0.25`).

## 3. Honest Visual Limitation Statement
- While all 11 spatial zones are fully furnished, equipped, and detailed, the models are **procedural Three.js geometric compositions** (`PROCEDURAL_DETAILED`), not photorealistic sculpted Blender sub-division `.glb` assets. For final commercial photography parity, individual hero assets (e.g., curved bouclé sofas, sculptural chairs, sanitaryware) should be replaced progressively with Draco-compressed `.glb` models via the `SceneAsset` pipeline.
