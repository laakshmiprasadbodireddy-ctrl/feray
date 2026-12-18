# The Moonlight Interiors — 3D Villa Master Blueprint (v1.0)

> **Brand:** The Moonlight Interiors  
> **Tagline:** *Where Every Space Finds Its Light.*  
> **Creative Direction:** Warm Architectural Luxury  
> **Coordinate Standard:** Right-handed Y-up, `1 unit = 1 meter`. Origin `(0, 0, 0)` at the center threshold of the Main Pivot Entrance Door.

---

## 1. Visual Design System & Material Palette

| Token | Hex | Architectural Role | PBR Material Roughness / Metalness |
| :--- | :--- | :--- | :--- |
| **Warm Ivory** | `#EDE5D8` | Primary UI canvas & plaster walls | Matte mineral plaster (`roughness: 0.85`, `metalness: 0.0`) |
| **Travertine** | `#D4C6B2` | Exterior cladding, feature walls, walkway slabs | Honed porous stone (`roughness: 0.68`, `metalness: 0.02`) |
| **Walnut** | `#49382D` | Pivot door, floating stair treads, soffits, slat dividers | Satin oiled timber (`roughness: 0.42`, `metalness: 0.04`) |
| **Champagne** | `#B49A78` | Brass inlays, chandelier armature, UI accents | Brushed champagne metal (`roughness: 0.28`, `metalness: 0.88`) |
| **Charcoal** | `#252522` | Steel window mullions, cantilevered fascia, gate slats | Powder-coated aluminum (`roughness: 0.35`, `metalness: 0.72`) |
| **Soft White** | `#FAF8F4` | Editorial cards, marble veining base, bouclé upholstery | Polished Calacatta (`roughness: 0.18`) / Bouclé (`roughness: 0.92`) |

### Typography
- **Display & Editorial Headings:** `Cormorant Garamond` (weights 400, 500, 600, italic accents)
- **Navigation, Specs & UI Body:** `Manrope` (weights 400, 500, 600)

---

## 2. Villa Architectural Coordinate Grid & Massing

- **Plot Footprint:** `X ∈ [-16, +16]` (`32m` wide), `Z ∈ [-14, +20]` (`34m` deep).
- **Main Villa Envelope:** `X ∈ [-12, +12]` (`24m` wide) × `Z ∈ [-10, +5]` (`15m` deep).
- **Elevation Levels:**
  - **Ground Datum:** `Y = 0.00m` (interior finished floor `Y = 0.15m`)
  - **Ground Floor Ceiling:** `Y = 3.60m` (Foyer & Living void extend to `Y = 7.40m`)
  - **First Floor Structural Slab:** `Y = 3.60m – 4.00m`
  - **First Floor Ceiling:** `Y = 7.40m`
  - **Cantilevered Roof & Warm LED Soffit:** `Y = 7.40m – 7.80m` (overhangs `2.2m` over front balcony & pool deck)

```mermaid
flowchart TB
    subgraph Plot["Plot & Arrival (Y = 0.0m)"]
        Gate["Automated Slatted Gate (Z = +15.5)"] --> Walkway["Lit Travertine Walkway + Pool (Z = +6 to +15)"]
        Walkway --> Door["Double-Height Walnut Pivot Door (0, 0, +5)"]
    end
    subgraph Ground["Ground Floor (Y = 0.15m)"]
        Door --> Foyer["01. Double-Height Foyer · About Us"]
        Foyer --> Living["02. Living & Dining Great Room · Projects & Philosophy"]
        Foyer --> Study["03. Executive Study · Our Team"]
        Living --> Kitchen["04. Architectural Kitchen · Services"]
        Foyer --> Garden["05. Pool Deck & Garden · Contact"]
        Foyer --> Stairs["Floating Walnut Staircase"]
    end
    subgraph First["First Floor (Y = 4.0m)"]
        Stairs --> Lounge["06. Mezzanine Family Lounge · Collections"]
        Lounge --> Master["07. Master Suite & Wardrobe · Bespoke Living"]
        Lounge --> Terrace["08. Cantilevered Glass Terrace · Book Consultation"]
    end
```

---

## 3. Room-by-Room Spatial Plan & Website Mapping

### Ground Floor (`Y = 0.15m`)

| Room ID | Bounds `(X, Z)` | Dimensions | Website Section | Key Architectural & Interactive Elements |
| :--- | :--- | :--- | :--- | :--- |
| `exterior` | `X: [-14, +14]`, `Z: [+5, +19]` | `28m × 14m` | **Arrival / Hero** | Sliding charcoal gate (`Z = +15.5`), illuminated travertine pavers, reflecting infinity pool (`X: [+3.5, +11.5], Z: [+6, +12.5]`), architectural olive & cypress trees |
| `foyer` | `X: [-3.2, +3.2]`, `Z: [-2.0, +5.0]` | `6.4m × 7.0m × 7.4m` | **About Us** | Double-height walnut pivot door, floating curved/cantilevered walnut staircase with glass balustrade, 14-globe brass chandelier, fluted walnut wall with warm LED reveals, marble plinth console |
| `living` | `X: [+3.2, +11.8]`, `Z: [-4.0, +4.5]` | `8.6m × 8.5m × 7.4m` | **Our Projects** | Double-height travertine fireplace monolith, modular ivory bouclé curved sofa, travertine coffee tables, suspended halo ring chandeliers, floor-to-ceiling glazing to pool |
| `kitchen` | `X: [+3.2, +11.8]`, `Z: [-9.8, -4.0]` | `8.6m × 5.8m × 3.6m` | **Services & Craft** | Waterfall Calacatta marble island (`3.8m × 1.1m`), charcoal matte tall cabinetry with walnut niche, vertical timber slat screen, sculptural linear brass pendant |
| `dining` | `X: [+3.2, +9.0]`, `Z: [-4.5, -1.0]` | Integrated | **Design Philosophy** | Honed marble dining slab (`3.2m × 1.2m`), 6 sculpted bouclé/walnut chairs, architectural linear suspension fixture |
| `study` | `X: [-11.8, -3.2]`, `Z: [-2.0, +4.5]` | `8.6m × 6.5m × 3.6m` | **Our Team** | Floor-to-ceiling backlit walnut library shelving, monolithic stone-and-walnut studio desk, leather lounge chair, warm brass desk lamp |
| `garden` | `X: [-11.8, +11.8]`, `Z: [-13.5, -9.8]` | Outdoor Deck | **Client Experience** | Poolside travertine loungers, outdoor firepit terrace, glowing perimeter landscape bollards |

### First Floor (`Y = 4.00m`)

| Room ID | Bounds `(X, Z)` | Dimensions | Website Section | Key Architectural & Interactive Elements |
| :--- | :--- | :--- | :--- | :--- |
| `lounge` | `X: [-3.2, +11.5]`, `Z: [-3.5, +4.5]` | Mezzanine Gallery | **Design Collections** | Frameless glass gallery railing overlooking foyer & living void, linen low-slung sectional, curated travertine art plinth, walnut ceiling soffit |
| `master` | `X: [-11.8, -3.2]`, `Z: [-9.0, +4.5]` | `8.6m × 13.5m × 3.4m` | **Bespoke Interiors** | King platform bed in walnut & linen, backlit travertine headboard wall, glass-door illuminated walk-in wardrobe, freestanding stone soaking tub alcove |
| `terrace` | `X: [+3.0, +11.8]`, `Z: [+4.5, +6.8]` | Cantilevered Sky Deck | **Consultation & Contact** | Cantilevered slab over arrival courtyard, glass balustrade, warm recessed perimeter soffit lighting, panoramic twilight horizon |

---

## 4. Camera Rig & Navigation Waypoints

| Waypoint | Camera Position `[x, y, z]` | Look-At Target `[x, y, z]` | FOV | Transition Trigger |
| :--- | :--- | :--- | :--- | :--- |
| `arrival` | `[0.0, 2.4, 21.5]` | `[0.0, 3.2, 0.0]` | `42°` | Initial load; frames full villa facade, pool, and closed gate |
| `driveway` | `[0.0, 2.0, 11.2]` | `[0.0, 2.5, 4.0]` | `45°` | Gate opens (`X` slide `4.6m`), path lights ignite sequentially |
| `foyer` | `[0.0, 1.85, 3.8]` | `[0.0, 2.6, -2.5]` | `52°` | Pivot door swings `85°`; reveals floating staircase & chandelier |
| `living` | `[5.2, 1.75, 2.8]` | `[8.0, 1.4, -2.2]` | `50°` | Room click / nav bar; showcases sofa, stone wall & pool glass |
| `kitchen` | `[6.2, 1.75, -2.2]` | `[7.8, 1.3, -7.2]` | `48°` | Island, cabinetry, and vertical walnut slats |
| `study` | `[-5.5, 1.7, 3.2]` | `[-8.5, 1.5, -0.5]` | `48°` | Backlit walnut library & studio desk |
| `lounge` | `[2.2, 5.7, 3.0]` | `[6.5, 5.2, -1.0]` | `50°` | Ascend staircase to First Floor mezzanine |
| `master` | `[-5.2, 5.65, 3.2]` | `[-8.2, 5.2, -3.5]` | `48°` | Master bedroom suite & glass wardrobe |
| `terrace` | `[7.5, 5.8, 6.2]` | `[1.5, 4.8, 12.0]` | `50°` | Sky balcony overlooking pool and dusk horizon |

---

## 5. Interactive Object Hotspots

1. **Automated Slatted Gate (`exterior`)** — Click to toggle open/close; reveals motorized bronze hardware & security integration specs.
2. **Double-Height Walnut Pivot Door (`foyer`)** — Click to swing open/close; displays custom acoustic timber core & concealed pivot engineering.
3. **Sculpted Floating Staircase (`foyer`)** — Cantilevered steel spine clad in oiled American walnut with low-iron tempered glass railing & step-tread LED wash.
4. **Curved Bouclé Modular Sofa (`living`)** — Belgian ivory bouclé upholstery over kiln-dried hardwood; customizable configurations & fabrics.
5. **Bookmatched Travertine Fireplace Monolith (`living`)** — Honed Roman travertine slabs with concealed linear vapor/bio-ethanol hearth.
6. **Calacatta Waterfall Kitchen Island (`kitchen`)** — Mitred natural marble monolith, push-to-open charcoal lacquer drawers, integrated induction & brass tapware.
7. **Backlit Walnut Atelier Library (`study`)** — Custom millwork with recessed 2700K linear grazing LEDs and concealed acoustic wall panels.
8. **Master Suite Upholstered Bed & Cove Ceiling (`master`)** — Custom linen headboard against fluted travertine with indirect dimmable cove lighting.

---

## 6. Lighting Modes (Day vs. Moonlight Night)

- **Moonlight Night Mode (Default Arrival):** Deep twilight indigo zenith (`#0E1420`) grading to warm dusk horizon (`#3A3242`), soft cool moonlight directional fill (`#9EB6D8`, intensity `0.55`), and **warm 2700K architectural interior & soffit lights** (`#FFD39B`) glowing through floor-to-ceiling glazing, casting pools of light onto the travertine walkway and pool surface.
- **Architectural Day Mode:** Crisp morning sky (`#DCE6F0`), warm natural sunlight (`#FFF5E6`, intensity `2.1`) casting clean geometric shadows through window mullions, with subtle interior task lighting accents.
