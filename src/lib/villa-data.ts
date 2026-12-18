export type RoomId =
  | "arrival"
  | "foyer"
  | "living"
  | "kitchen"
  | "dining"
  | "study"
  | "guest"
  | "garden"
  | "lounge"
  | "master"
  | "terrace";

export type FloorLevel = "exterior" | "ground" | "first";

export interface RoomWaypoint {
  id: RoomId;
  name: string;
  floor: FloorLevel;
  floorLabel: string;
  sectionLabel: string;
  sectionHref: string;
  tagline: string;
  description: string;
  dimensions: string;
  materials: string[];
  cameraPos: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const VILLA_ROOMS: RoomWaypoint[] = [
  {
    id: "arrival",
    name: "Exterior Arrival",
    floor: "exterior",
    floorLabel: "Exterior",
    sectionLabel: "Welcome",
    sectionHref: "/",
    tagline: "Beyond Interiors. Into Living.",
    description:
      "A two-storey travertine, walnut, and architectural glass residence set behind an automated slatted gate and infinity reflecting pool.",
    dimensions: "28m × 14m Courtyard",
    materials: ["Honed Travertine", "Powder-Coated Charcoal", "Warm 2700K Soffits"],
    cameraPos: [0.0, 2.4, 18.8],
    target: [0.0, 2.8, 0.0],
    fov: 42,
  },
  {
    id: "foyer",
    name: "Entrance Foyer",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "About Us",
    sectionHref: "/about",
    tagline: "Where Every Space Finds Its Light.",
    description:
      "A 7.4m double-height gallery anchored by a floating American walnut staircase, Calacatta marble floor, and a sculptural 14-globe brass chandelier.",
    dimensions: "6.4m × 7.0m × 7.4m",
    materials: ["Calacatta Marble", "Oiled Walnut", "Brushed Champagne Brass"],
    cameraPos: [0.0, 1.9, 4.75],
    target: [0.0, 2.2, -1.8],
    fov: 52,
  },
  {
    id: "living",
    name: "Living Great Room",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "Our Projects",
    sectionHref: "/projects",
    tagline: "Sculpted Volumes, TV Showcase & Natural Stone.",
    description:
      "Right of the entrance: double-height glazing opens toward the reflecting pool, pairing a grand illuminated TV showcase wall (trophies, plants, art & speakers) with curved bouclé seating.",
    dimensions: "8.6m × 8.5m × 7.4m",
    materials: ["Roman Travertine", "Belgian Bouclé", "Walnut Showcase"],
    cameraPos: [4.8, 1.8, 2.8],
    target: [10.6, 1.55, 0.2],
    fov: 52,
  },
  {
    id: "kitchen",
    name: "Architectural Kitchen",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "Services",
    sectionHref: "/services",
    tagline: "Left of Entrance · Full Culinary Atelier.",
    description:
      "Situated directly left of the entrance: a mitred waterfall island with induction hob & chimney hood, tall fridge & oven tower, double sink, upper glass cupboards, and complete utensils.",
    dimensions: "8.4m × 6.5m × 3.6m",
    materials: ["Mitred Calacatta", "Matte Charcoal Lacquer", "Fluted Walnut"],
    cameraPos: [-4.4, 1.82, 3.6],
    target: [-8.6, 1.35, 0.4],
    fov: 52,
  },
  {
    id: "dining",
    name: "Formal Dining",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "Design Philosophy",
    sectionHref: "/about#philosophy",
    tagline: "Gatherings Framed in Warm Light.",
    description:
      "A monolithic travertine-and-marble dining table for six with crockery display vitrine, illuminated by a linear architectural brass suspension.",
    dimensions: "5.8m × 3.8m × 3.6m",
    materials: ["Honed Marble Slab", "Upholstered Bouclé", "Linear Brass LED"],
    cameraPos: [4.6, 1.78, -2.8],
    target: [8.2, 1.25, -5.4],
    fov: 48,
  },
  {
    id: "study",
    name: "Executive Study",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "Our Team",
    sectionHref: "/team",
    tagline: "Focused Craft & Material Library.",
    description:
      "Backlit walnut library shelving, curated stone sample ledges, and a monolithic architectural desk tucked quietly behind the dining pavilion.",
    dimensions: "8.4m × 4.2m × 3.6m",
    materials: ["Backlit Walnut", "Saddle Leather", "Brushed Bronze"],
    cameraPos: [4.6, 1.75, -6.2],
    target: [8.2, 1.35, -8.8],
    fov: 48,
  },
  {
    id: "guest",
    name: "Guest Suite & Bath",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "Guest Living",
    sectionHref: "/collections#suites",
    tagline: "Warm Oak & Ivory En-Suite Sanctuary.",
    description:
      "Private ground-floor guest suite with engineered oak wardrobe, study nook, ceiling fan, and porcelain-tiled en-suite rain shower.",
    dimensions: "8.4m × 7.4m × 3.6m",
    materials: ["Warm Oak", "Porcelain Tile", "Belgian Linen"],
    cameraPos: [-4.6, 1.75, -3.0],
    target: [-8.4, 1.25, -6.2],
    fov: 50,
  },
  {
    id: "garden",
    name: "Pool Deck & Garden",
    floor: "ground",
    floorLabel: "Ground Floor",
    sectionLabel: "Client Stories",
    sectionHref: "/testimonials",
    tagline: "Indoor-Outdoor Tranquility.",
    description:
      "Stepped travertine pavers alongside the infinity pool, architectural cypress silhouettes, and warm perimeter bollard illumination.",
    dimensions: "Poolside Deck & Lawn",
    materials: ["Anti-Slip Travertine", "Basalt Pool Coping", "Landscape Warm LED"],
    cameraPos: [8.8, 1.9, 13.8],
    target: [2.5, 2.2, 3.5],
    fov: 48,
  },
  {
    id: "lounge",
    name: "Mezzanine Lounge",
    floor: "first",
    floorLabel: "First Floor",
    sectionLabel: "Collections",
    sectionHref: "/collections",
    tagline: "Curated Palettes & Upper Gallery.",
    description:
      "An elevated glass-balustrade gallery overlooking the double-height living void, showcasing curated textiles, woods, and lighting collections.",
    dimensions: "11.0m × 6.5m × 3.4m",
    materials: ["Low-Iron Glass", "Natural Linen", "Warm Plaster"],
    cameraPos: [2.4, 5.7, -3.2],
    target: [7.2, 5.0, -5.8],
    fov: 50,
  },
  {
    id: "master",
    name: "Master Suite",
    floor: "first",
    floorLabel: "First Floor",
    sectionLabel: "Bespoke Suites",
    sectionHref: "/collections#suites",
    tagline: "Restorative Sanctuary in Stone & Linen.",
    description:
      "Fluted travertine headboard wall with indirect cove lighting, custom walnut platform bed, and illuminated glass-front walk-in wardrobe.",
    dimensions: "8.6m × 13.5m × 3.4m",
    materials: ["Fluted Travertine", "Belgian Linen", "Smoked Glass Wardrobe"],
    cameraPos: [-4.6, 5.65, 3.0],
    target: [-8.5, 5.05, -2.8],
    fov: 48,
  },
  {
    id: "terrace",
    name: "Cantilevered Terrace",
    floor: "first",
    floorLabel: "First Floor",
    sectionLabel: "Book Consultation",
    sectionHref: "/contact",
    tagline: "Elevated Perspective at Dusk.",
    description:
      "An expansive cantilevered sky terrace framed by frameless glass balustrades and recessed walnut soffit lighting overlooking the evening horizon.",
    dimensions: "8.8m × 2.4m Cantilever",
    materials: ["Walnut Soffit", "Tempered Glass", "Architectural Plaster"],
    cameraPos: [9.6, 5.85, 6.2],
    target: [2.0, 4.4, 12.5],
    fov: 50,
  },
];

export interface RoomSubView {
  id: string;
  roomId: RoomId;
  label: string;
  cameraPos: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export const ROOM_SUB_VIEWS: RoomSubView[] = [
  {
    id: "arrival-gate",
    roomId: "arrival",
    label: "Main Gate & Walkway",
    cameraPos: [0.0, 2.4, 18.8],
    target: [0.0, 2.8, 0.0],
    fov: 42,
  },
  {
    id: "arrival-cars",
    roomId: "arrival",
    label: "Motor Court & Luxury Cars",
    cameraPos: [-2.6, 2.25, 23.8],
    target: [-6.8, 1.2, 14.5],
    fov: 46,
  },
  {
    id: "arrival-pool",
    roomId: "arrival",
    label: "Infinity Pool & Loungers",
    cameraPos: [11.6, 2.2, 15.2],
    target: [7.2, 1.0, 9.2],
    fov: 48,
  },
  {
    id: "garden-park",
    roomId: "garden",
    label: "Private Park & Fountain",
    cameraPos: [12.4, 2.4, 12.8],
    target: [17.0, 1.25, 4.8],
    fov: 48,
  },
  {
    id: "kitchen-island",
    roomId: "kitchen",
    label: "Island & Cooktop",
    cameraPos: [-4.4, 1.82, 3.6],
    target: [-8.6, 1.35, 0.4],
    fov: 52,
  },
  {
    id: "kitchen-sink",
    roomId: "kitchen",
    label: "Sink & Utensils",
    cameraPos: [-5.6, 1.85, 1.4],
    target: [-7.3, 1.35, -1.6],
    fov: 50,
  },
  {
    id: "kitchen-appliances",
    roomId: "kitchen",
    label: "Fridge & Ovens",
    cameraPos: [-6.4, 1.85, 2.4],
    target: [-10.8, 1.45, 1.1],
    fov: 50,
  },
  {
    id: "living-showcase",
    roomId: "living",
    label: "TV Showcase & Trophies",
    cameraPos: [4.8, 1.8, 2.8],
    target: [10.6, 1.55, 0.2],
    fov: 52,
  },
  {
    id: "living-sofa",
    roomId: "living",
    label: "Sofa & Fireplace",
    cameraPos: [6.4, 1.9, 4.1],
    target: [8.4, 1.1, 0.5],
    fov: 50,
  },
  {
    id: "guest-bed",
    roomId: "guest",
    label: "Bedroom & Study",
    cameraPos: [-4.6, 1.75, -3.0],
    target: [-8.4, 1.25, -6.2],
    fov: 50,
  },
  {
    id: "guest-bath",
    roomId: "guest",
    label: "En-Suite Bathroom",
    cameraPos: [-6.6, 1.8, -5.2],
    target: [-4.5, 1.25, -7.8],
    fov: 50,
  },
  {
    id: "master-bed",
    roomId: "master",
    label: "King Bedroom",
    cameraPos: [-4.6, 5.65, 3.0],
    target: [-8.5, 5.05, -2.8],
    fov: 48,
  },
  {
    id: "master-wardrobe",
    roomId: "master",
    label: "Walk-In Wardrobe",
    cameraPos: [-5.6, 5.65, -4.4],
    target: [-8.8, 5.2, -8.2],
    fov: 50,
  },
  {
    id: "master-bath",
    roomId: "master",
    label: "Spa Bathroom",
    cameraPos: [-6.6, 5.65, -4.6],
    target: [-4.6, 5.1, -8.0],
    fov: 52,
  },
];

export interface RoomPortal {
  fromRoom: RoomId;
  toRoom: RoomId;
  label: string;
  position: [number, number, number];
  direction?: "forward" | "back";
}

export const ROOM_PORTALS: RoomPortal[] = [
  { fromRoom: "arrival", toRoom: "foyer", label: "Enter Foyer", position: [0.0, 1.4, 5.4], direction: "forward" },
  { fromRoom: "arrival", toRoom: "garden", label: "Pool Deck", position: [7.5, 1.2, 12.6], direction: "forward" },

  { fromRoom: "foyer", toRoom: "arrival", label: "Back to Courtyard", position: [0.0, 1.5, 4.7], direction: "back" },
  { fromRoom: "foyer", toRoom: "kitchen", label: "Enter Kitchen", position: [-3.2, 1.55, 0.2], direction: "forward" },
  { fromRoom: "foyer", toRoom: "living", label: "Living & TV Showcase", position: [3.2, 1.55, 0.2], direction: "forward" },
  { fromRoom: "foyer", toRoom: "dining", label: "Formal Dining", position: [3.2, 1.55, -2.5], direction: "forward" },
  { fromRoom: "foyer", toRoom: "guest", label: "Guest Suite", position: [-2.6, 1.55, -3.2], direction: "forward" },
  { fromRoom: "foyer", toRoom: "lounge", label: "Go Upstairs", position: [-2.1, 2.7, -0.8], direction: "forward" },

  { fromRoom: "kitchen", toRoom: "foyer", label: "Back to Foyer", position: [-3.4, 1.55, 1.8], direction: "back" },
  { fromRoom: "kitchen", toRoom: "guest", label: "Guest Suite", position: [-4.6, 1.55, -1.8], direction: "forward" },

  { fromRoom: "living", toRoom: "foyer", label: "Back to Foyer", position: [3.5, 1.55, 1.8], direction: "back" },
  { fromRoom: "living", toRoom: "dining", label: "Formal Dining", position: [7.4, 1.55, -3.6], direction: "forward" },
  { fromRoom: "living", toRoom: "garden", label: "Pool Deck", position: [8.6, 1.55, 4.2], direction: "forward" },

  { fromRoom: "dining", toRoom: "foyer", label: "Back to Foyer", position: [3.6, 1.55, -3.2], direction: "back" },
  { fromRoom: "dining", toRoom: "living", label: "Back to Living", position: [7.4, 1.55, -3.4], direction: "back" },
  { fromRoom: "dining", toRoom: "study", label: "Executive Study", position: [7.4, 1.55, -7.0], direction: "forward" },

  { fromRoom: "study", toRoom: "dining", label: "Back to Dining", position: [6.4, 1.55, -6.2], direction: "back" },
  { fromRoom: "study", toRoom: "foyer", label: "Back to Foyer", position: [4.2, 1.55, -4.6], direction: "back" },

  { fromRoom: "guest", toRoom: "kitchen", label: "Back to Kitchen", position: [-4.4, 1.55, -2.4], direction: "back" },
  { fromRoom: "guest", toRoom: "foyer", label: "Back to Foyer", position: [-3.2, 1.55, -3.4], direction: "back" },

  { fromRoom: "garden", toRoom: "living", label: "Back Inside Living", position: [7.5, 1.55, 4.8], direction: "back" },
  { fromRoom: "garden", toRoom: "arrival", label: "Back to Courtyard", position: [1.5, 1.4, 14.5], direction: "back" },

  { fromRoom: "lounge", toRoom: "foyer", label: "Downstairs to Foyer", position: [-2.1, 4.7, -2.0], direction: "back" },
  { fromRoom: "lounge", toRoom: "master", label: "Master Suite", position: [-2.8, 5.2, -3.6], direction: "forward" },
  { fromRoom: "lounge", toRoom: "terrace", label: "Sky Terrace", position: [4.2, 5.2, 3.8], direction: "forward" },

  { fromRoom: "master", toRoom: "lounge", label: "Back to Mezzanine", position: [-3.0, 5.2, -3.2], direction: "back" },
  { fromRoom: "terrace", toRoom: "lounge", label: "Back to Mezzanine", position: [4.2, 5.2, 4.0], direction: "back" },
];

export interface InteractiveHotspotSeed {
  slug: string;
  roomId: RoomId;
  title: string;
  category: string;
  style: string;
  material: string;
  finish: string;
  dimensions: string;
  customizable: string;
  description: string;
  position: [number, number, number];
}

export const DEFAULT_HOTSPOTS: InteractiveHotspotSeed[] = [
  {
    slug: "automated-slatted-gate",
    roomId: "arrival",
    title: "Automated Architectural Gate",
    category: "Exterior Arrival",
    style: "Contemporary Geometric",
    material: "Powder-Coated Aluminum & Concealed Steel Track",
    finish: "Charcoal Matte (#252522) with Warm Bollard Grazing",
    dimensions: "4.6m Wide × 2.1m High",
    customizable: "Laser-cut bronze screens, walnut louvers, smart access control",
    description:
      "Motorized sliding entrance gate designed as an architectural threshold between the street and the twilight courtyard.",
    position: [0.0, 1.35, 15.5],
  },
  {
    slug: "walnut-pivot-door",
    roomId: "foyer",
    title: "Double-Height Walnut Pivot Door",
    category: "Entrance Architecture",
    style: "Warm Architectural Luxury",
    material: "Solid Acoustic Core & American Walnut Veneer",
    finish: "Hand-Rubbed Satin Oil with Brushed Champagne Pull",
    dimensions: "2.2m Wide × 4.6m High",
    customizable: "Custom height up to 5.4m, fluted or smooth grain, bronze inlay",
    description:
      "A monumental concealed-hinge pivot door flanked by floor-to-ceiling low-iron sidelights that wash the foyer in twilight glow.",
    position: [0.0, 2.0, 5.05],
  },
  {
    slug: "floating-walnut-staircase",
    roomId: "foyer",
    title: "Cantilevered Walnut Staircase",
    category: "Architectural Feature",
    style: "Sculptural Minimalism",
    material: "Structural Steel Stringer, Solid Walnut Treads & Low-Iron Glass",
    finish: "Recessed 2700K Step-Wash LEDs",
    dimensions: "1.35m Tread Width × 3.85m Rise",
    customizable: "Travertine treads, curved handrail, smoked or clear balustrade",
    description:
      "Self-supporting treads appear to float beside the foyer wall, drawing visitors upward toward the mezzanine gallery.",
    position: [-2.1, 2.15, -0.5],
  },
  {
    slug: "curved-boucle-sofa",
    roomId: "living",
    title: "Modular Bouclé Living Sofa",
    category: "Living Room Furniture",
    style: "Contemporary Soft Minimal",
    material: "Kiln-Dried Hardwood Frame & Belgian Ivory Bouclé",
    finish: "Customizable Textile & Walnut Plinth Base",
    dimensions: "4.2m × 2.4m Modular L-Configuration",
    customizable: "Made-to-order modules, linen/velvet/bouclé swatches, seat depth",
    description:
      "Low-slung architectural seating tailored for open-plan double-height living spaces without obstructing garden sightlines.",
    position: [7.6, 0.95, 1.2],
  },
  {
    slug: "travertine-fireplace-wall",
    roomId: "living",
    title: "TV Showcase & Travertine Monolith",
    category: "Wall & Entertainment Unit",
    style: "Warm Architectural Luxury",
    material: "Bookmatched Roman Travertine, Walnut Showcase & Brass Plinths",
    finish: "Honed Matte Open-Pore Seal with Backlit Trophy Niches",
    dimensions: "6.4m Wide × 7.2m High",
    customizable: "Trophy vitrines, plant alcoves, recessed 75-inch OLED & hearth",
    description:
      "A towering natural stone TV showcase flanked by illuminated shelving for trophies, awards, indoor plants, books, and tower speakers.",
    position: [10.9, 2.2, 0.2],
  },
  {
    slug: "calacatta-waterfall-island",
    roomId: "kitchen",
    title: "Calacatta Waterfall Kitchen & Atelier",
    category: "Modular Kitchen",
    style: "Architectural Monolith",
    material: "Mitred Calacatta Marble, Matte Charcoal Lacquer & Walnut",
    finish: "Satin Honed Stone with Brushed Champagne Tapware",
    dimensions: "3.6m × 1.2m Island + Full L-Suite",
    customizable: "Marble/quartz/granite slabs, pocket-door tall units, appliance tower",
    description:
      "Complete left-of-entrance culinary suite with induction hob, chimney hood, double-door fridge, double ovens, hanging utensils, and double sink.",
    position: [-7.0, 1.18, 1.3],
  },
  {
    slug: "backlit-walnut-library",
    roomId: "study",
    title: "Backlit Walnut Atelier Library",
    category: "Custom Millwork",
    style: "Executive Editorial",
    material: "Fluted American Walnut & Brushed Champagne Edge Trim",
    finish: "2700K Integrated Shelf Grazing Lighting",
    dimensions: "7.2m Wide × 3.4m High",
    customizable: "Glass display vitrines, concealed filing or acoustic panelling",
    description:
      "Floor-to-ceiling bespoke joinery integrating indirect lighting, concealed storage, and material sample displays.",
    position: [7.5, 1.85, -9.1],
  },
  {
    slug: "master-cove-suite",
    roomId: "master",
    title: "Fluted Travertine & Cove Master Bed",
    category: "Bedroom Interiors",
    style: "Serene Architectural Sanctuary",
    material: "Fluted Travertine Headboard Wall, Walnut Frame & Belgian Linen",
    finish: "Dimmable Indirect Perimeter Cove Lighting",
    dimensions: "King Suite (2.2m × 2.3m Bed Frame)",
    customizable: "Integrated floating nightstands, motorized sheer drapery, wardrobe tint",
    description:
      "Designed around circadian warmth—indirect architectural lighting eliminates glare while highlighting natural stone textures.",
    position: [-8.2, 4.95, -2.5],
  },
];

export interface DesignCollection {
  id: string;
  name: string;
  subtitle: string;
  palette: string[];
  materials: string[];
  description: string;
  image: string;
}

export const DESIGN_COLLECTIONS: DesignCollection[] = [
  {
    id: "warm-architectural-luxury",
    name: "Warm Architectural Luxury",
    subtitle: "Signature Feray Interiors Direction",
    palette: ["#EDE5D8", "#D4C6B2", "#49382D", "#B49A78"],
    materials: ["Honed Roman Travertine", "Oiled American Walnut", "Belgian Bouclé", "Brushed Champagne Brass"],
    description:
      "Our signature language balances quiet stone monoliths with tactile walnut joinery and warm 2700K indirect illumination.",
    image: "/images/villa/foyer-staircase.jpg",
  },
  {
    id: "sculpted-stone-monolith",
    name: "Sculpted Stone & Glass",
    subtitle: "Open-Plan Living & Double-Height Volumes",
    palette: ["#FAF8F4", "#D4C6B2", "#252522", "#9A8B7A"],
    materials: ["Bookmatched Calacatta", "Low-Iron Acoustic Glass", "Textured Lime Plaster", "Anodized Bronze"],
    description:
      "Floor-to-ceiling transparencies dissolve indoor-outdoor boundaries while natural stone walls anchor expansive volumes.",
    image: "/images/villa/living-dining.jpg",
  },
  {
    id: "nocturnal-warmth",
    name: "Twilight & Nocturnal Glow",
    subtitle: "Architectural Lighting Design",
    palette: ["#1D1D1A", "#49382D", "#B49A78", "#EDE5D8"],
    materials: ["Smoked Oak", "Dark Matte Lacquer", "Linear Wall Grazers", "Antique Brass Hardware"],
    description:
      "Carefully calibrated evening scenes layer recessed ceiling coves, soffit washes, and sculptural pendants for dramatic calm.",
    image: "/images/villa/exterior-dusk.jpg",
  },
];

export interface TourWaypoint {
  id: string;
  label: string;
  roomId: RoomId;
  subViewId?: string;
}

export const TOUR_WAYPOINTS: TourWaypoint[] = [
  { id: "tour-arrival", label: "Exterior Gate & Villa Facade", roomId: "arrival" },
  { id: "tour-cars", label: "Motor Court & Luxury Cars", roomId: "arrival", subViewId: "arrival-cars" },
  { id: "tour-pool", label: "Infinity Pool & Loungers", roomId: "arrival", subViewId: "arrival-pool" },
  { id: "tour-garden", label: "Pool Deck & Fire Lounge", roomId: "garden" },
  { id: "tour-park", label: "Private Park, Pergola & Fountain", roomId: "garden", subViewId: "garden-park" },
  { id: "tour-foyer", label: "Double-Height Entrance Foyer", roomId: "foyer" },
  { id: "tour-kitchen", label: "Architectural Kitchen Overview", roomId: "kitchen" },
  { id: "tour-kitchen-island", label: "Calacatta Island & Cooktop", roomId: "kitchen", subViewId: "kitchen-island" },
  { id: "tour-kitchen-sink", label: "Double Sink & Utensil Rail", roomId: "kitchen", subViewId: "kitchen-sink" },
  { id: "tour-kitchen-appliances", label: "Double Fridge & Built-In Ovens", roomId: "kitchen", subViewId: "kitchen-appliances" },
  { id: "tour-living", label: "Living Great Room Overview", roomId: "living" },
  { id: "tour-living-showcase", label: "TV Showcase, Trophies & Plants", roomId: "living", subViewId: "living-showcase" },
  { id: "tour-living-sofa", label: "Modular Bouclé Sofa & Hearth", roomId: "living", subViewId: "living-sofa" },
  { id: "tour-dining", label: "Formal Dining & Crockery Suite", roomId: "dining" },
  { id: "tour-study", label: "Executive Study & Bookmatched Wall", roomId: "study" },
  { id: "tour-guest", label: "Guest Bedroom Suite", roomId: "guest" },
  { id: "tour-guest-bath", label: "Guest En-Suite Bathroom", roomId: "guest", subViewId: "guest-bath" },
  { id: "tour-lounge", label: "First Floor Mezzanine Lounge", roomId: "lounge" },
  { id: "tour-master", label: "Master King Bedroom Sanctuary", roomId: "master" },
  { id: "tour-master-wardrobe", label: "Master Walk-In Wardrobe", roomId: "master", subViewId: "master-wardrobe" },
  { id: "tour-master-bath", label: "Master Spa Bathroom", roomId: "master", subViewId: "master-bath" },
  { id: "tour-terrace", label: "Cantilevered Sky Terrace", roomId: "terrace" },
];

export const PROCESS_STAGES = [
  {
    step: "01",
    pillar: "Flexible",
    highlight: "Flexible Appointments",
    title: "Spatial Discovery & Brief",
    detail:
      "Flexible studio, virtual, or on-site consultation appointments scheduled around your calendar—mapping architectural layouts, lifestyle flow, and scope without pressure.",
  },
  {
    step: "02",
    pillar: "Feasible",
    highlight: "Feasible Design Revisions",
    title: "3D Architectural Visualization",
    detail:
      "Feasible design changes explored transparently in 3D across finishes, stone, woodwork, and lighting—ensuring every adjustment fits both aesthetics and practical buildability.",
  },
  {
    step: "03",
    pillar: "Fast",
    highlight: "Faster Execution",
    title: "Technical Drawings & Engineering",
    detail:
      "Fast-tracked MEP schematics, millimeter-accurate joinery details, and coordinated fabrication workflows designed for brisk, delay-free site execution.",
  },
  {
    step: "04",
    pillar: "Finest",
    highlight: "Finest Delivery",
    title: "Precision Execution & Handover",
    detail:
      "Finest factory-crafted cabinetry, bespoke stonework, thorough quality checks, and white-glove turnkey delivery built to endure.",
  },
];
