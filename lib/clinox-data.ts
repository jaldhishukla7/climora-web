import type { RegionKey } from "@/lib/site-config"

export interface ClinoxCategory {
  id: string
  name: string
  tag: string
  image: { src: string; alt: string }
  summary: string
  materials: string
  applications: string
  highlights: string[]
}

export interface ClinoxMaterialSpec {
  material: string
  lifespan: string
  maintenance: string
  sustainability: string
  bestFor: string
}

export interface ClinoxFaq {
  q: string
  a: string
}

export const CLINOX_HERO_IMAGE = "/images/clinox/clinox-urban-furniture.jpg"

export function getClinoxContent(region: RegionKey) {
  const isUs = region === "us"
  const climateLabel = isUs ? "North American climates" : "Indian climates"
  const outdoorLabel = isUs
    ? "demanding North American outdoor conditions — intense UV exposure, snow and freeze-thaw cycles, heavy rain, and coastal salt air"
    : "demanding Indian outdoor conditions — intense UV radiation, heavy monsoon cycles, high humidity, and coastal salt spray"
  const deliveryLabel = isUs
    ? "nationwide US delivery and installation support"
    : "pan-India delivery and installation support"
  const citiesLabel = isUs
    ? "across US commercial, campus, and municipal sites"
    : "across Indian cities"

  return {
    brand: "Climora ClinoX",
    short: "ClinoX",
    subtitle: "Metal Urban Furniture & Architectural Site Products",
    heroSummary: `Commercial-grade metal urban furniture, architectural street seating, planter boxes, stainless steel bollards, litter bins, shelters, and pergolas — engineered for ${climateLabel} and high-traffic public spaces.`,
    pills: [
      "10+ urban furniture categories",
      "Custom sizes & 50+ RAL powder finishes",
      "SS 304 / 316, Aluminum, MS & WPC/NFC",
    ],
    overviewHeading: "Climora ClinoX — Metal Urban Furniture",
    overviewParagraphs: [
      "Climora ClinoX is our dedicated Metal Urban Furniture and architectural site-furnishing lineup, built around commercial-grade Mild Steel, SS 304/316 Stainless Steel, Powder-Coated Aluminum, and Metal–WPC/NFC Wood hybrids. Instead of sourcing benches, bins, planters, bollards, and shelters from fragmented vendors, developers, architects, and municipal bodies can specify one coordinated metal urban furniture package fabricated to project drawings.",
      "The lineup spans outdoor and park benches (including aluminum, MS, SS, cast iron, circular, and modular seating), architectural planter boxes, outdoor litter and dual-stream recycling dustbins, SS 304/316 safety bollards, commuter bus stop shelters, cantilever car parking sheds, architectural pergolas and gazebos, heavy-duty institutional canteen tables, and weather-sealed solar/LED street lighting structures.",
      `Every ClinoX product is engineered for ${outdoorLabel}. Frame metals, timber or WPC/NFC slats, architectural RAL powder-coating shades, anti-graffiti coatings, and bespoke dimensions are customized per project and quoted on request.`,
    ],
    highlights: [
      {
        number: "01",
        title: "Structural Rigidity & Vandal Resistance",
        body: "Heavy-gauge Mild Steel, SS 304/316, and marine-grade Aluminum frames deliver high load-bearing capacity and long-term safety in public parks, transit hubs, and streetscapes.",
      },
      {
        number: "02",
        title: isUs ? "Engineered for Outdoor Climate Extremes" : "Engineered for Indian Climate Extremes",
        body: "Dual-coat architectural powder finishes, hot-dip galvanized substrates, and UV-stabilized WPC/NFC composites resist monsoon moisture, heat warping, termites, and coastal salt air.",
      },
      {
        number: "03",
        title: "Material Harmony & Biophilic Aesthetics",
        body: "Combines the structural skeleton of precision-fabricated metal with warm wood-grain WPC, NFC Wood, or seasoned hardwood slats to elevate concrete urban landscapes.",
      },
      {
        number: "04",
        title: "Custom Fabrication & Bulk Project Supply",
        body: `Flexible sizes, 50+ RAL powder-coated colors, laser-cut branding, and modular layouts built to your landscape architect drawings with ${deliveryLabel}.`,
      },
    ],
    categories: [
      {
        id: "outdoor-benches",
        name: "Outdoor & Park Benches",
        tag: "SEATING SYSTEMS",
        image: {
          src: "/images/clinox/clinox-benches.jpg",
          alt: "Powder-coated steel and wood-composite slat outdoor park benches along a promenade",
        },
        summary:
          "Ergonomic park, garden, and street benches built from Aluminum, Mild Steel, Stainless Steel, Cast Iron, and Metal + WPC/NFC Wood slats — including backrest, backless, circular, wall-mounted, and modular configurations.",
        materials: "Aluminum, Mild Steel (MS), SS 304/316, Cast Iron, WPC & NFC Wood",
        applications: "Public parks, gated communities, corporate plazas, hospitals, promenades",
        highlights: [
          "Ergonomic seat-to-backrest contour for extended comfort",
          "Anti-rust powder-coated frames with anchor-bolt mounting",
          "Zero-splinter, termite-resistant WPC/NFC or seasoned hardwood slats",
        ],
      },
      {
        id: "architectural-planters",
        name: "Architectural Planter Boxes",
        tag: "BIOPHILIC LANDSCAPING",
        image: {
          src: "/images/clinox/clinox-planters-bins.jpg",
          alt: "Architectural metal planter boxes with greenery and stainless steel bins on a corporate plaza",
        },
        summary:
          "Durable square, rectangular, trough, and custom-profile planter boxes fabricated in Mild Steel, Stainless Steel, Aluminum, and Metal-Wood combinations for green urban infrastructure.",
        materials: "Powder-Coated MS, SS 304/316, Aluminum, Metal & Wood Hybrid",
        applications: "Commercial developments, podium decks, hotels, civic plazas, campuses",
        highlights: [
          "Internal waterproof lining and integrated drainage channels",
          "Supports biophilic and green-building landscape design goals",
          "Custom RAL shades and laser-cut architectural facades",
        ],
      },
      {
        id: "litter-recycling-bins",
        name: "Outdoor Dustbins & Recycling Stations",
        tag: "WASTE MANAGEMENT",
        image: {
          src: "/images/clinox/clinox-dustbins.jpg",
          alt: "Brushed stainless steel and perforated powder-coated outdoor dual-stream recycling dustbins",
        },
        summary:
          "Hygienic perforated steel bins, SS 304/316 litter bins, dual-compartment segregation units, metal mesh bins, ashtray bins, and wood-slat clad outdoor waste receptacles.",
        materials: "SS 304/316, Perforated Galvanized Steel, MS + WPC Slats",
        applications: "Airports, retail centers, transit concourses, campuses, public streets",
        highlights: [
          "Dry/wet & multi-stream color-coded waste segregation",
          "Lockable hinged doors with removable galvanized inner liners",
          "Rain-hood tops and heavy-duty pedestal or surface mounting",
        ],
      },
      {
        id: "ss-bollards",
        name: "SS Traffic & Pedestrian Bollards",
        tag: "SAFETY INFRASTRUCTURE",
        image: {
          src: "/images/clinox/clinox-bollards-lights.jpg",
          alt: "Brushed stainless steel safety bollards and LED street light poles along a pedestrian walkway",
        },
        summary:
          "Heavy-duty Stainless Steel (SS 304 and SS 316) fixed, removable, and reflective safety bollards engineered for perimeter security, vehicle control, and pedestrian walkway protection.",
        materials: "SS 304 & SS 316 Stainless Steel, Brushed or Mirror Finish",
        applications: "Corporate campuses, hotels, airports, pedestrian plazas, parking zones",
        highlights: [
          "High-impact resistance to protect facades and walkways",
          "High-visibility reflective bands and optional integrated LED heads",
          "Marine-grade SS 316 option for coastal and humid regions",
        ],
      },
      {
        id: "bus-shelters",
        name: "Bus Stop & Transit Shelters",
        tag: "URBAN TRANSIT",
        image: {
          src: "/images/clinox/clinox-shelters.jpg",
          alt: "Modern powder-coated steel and aluminum bus stop shelter along a city boulevard",
        },
        summary:
          "Modular commuter and passenger waiting shelters fabricated with high-strength Mild Steel, Stainless Steel, and Aluminum frames, protective roofing, and integrated seating.",
        materials: "Structural MS, SS 304, Powder-Coated Aluminum, Tempered Glass / ACP",
        applications: "Municipal transit corridors, campuses, industrial parks, residential districts",
        highlights: [
          "Engineered for high wind loads, heavy rain, and solar heat",
          "Open sightlines with optional LED lighting and backlit signage bays",
          "Accessible layout with integrated metal waiting benches",
        ],
      },
      {
        id: "car-parking-sheds",
        name: "Car Parking Sheds & Canopies",
        tag: "VEHICLE PROTECTION",
        image: {
          src: "/images/clinox/clinox-car-sheds.jpg",
          alt: "Cantilever structural steel car parking canopies shading a commercial parking lot",
        },
        summary:
          "Cantilever and multi-bay structural steel car parking shelters and canopies engineered to shield commercial, industrial, and residential fleets from UV, rain, and hail.",
        materials: "Hot-Dip Galvanized / Epoxy-Coated MS Columns, Tensile / Polycarbonate / Metal Roofing",
        applications: "Corporate offices, factories, multi-family properties, hospitals, malls",
        highlights: [
          "Single-post cantilever designs maximizing bay maneuverability",
          "Reduces cabin heat build-up and UV finish exposure",
          "Modular multi-bay expansion with guttered rainwater drainage",
        ],
      },
      {
        id: "pergolas-gazebos",
        name: "Architectural Pergolas, Cabanas & Gazebos",
        tag: "ARCHITECTURAL SHADING",
        image: {
          src: "/images/clinox/clinox-pergola-canteen.jpg",
          alt: "Powder-coated aluminum louvered architectural pergola in a landscaped corporate courtyard",
        },
        summary:
          "Custom-built powder-coated aluminum and structural steel pergolas, louvered shade canopies, poolside cabanas, and outdoor gazebos for terraces, plazas, and resorts.",
        materials: "Powder-Coated Aluminum, Structural MS/SS, Treated Timber / WPC Louvers",
        applications: "Resort pool decks, rooftop terraces, clubhouses, commercial courtyards",
        highlights: [
          "Lowers direct solar glare and ambient deck temperatures",
          "Defines distinct outdoor dining, lounge, and social zones",
          "Concealed structural fasteners for clean architectural lines",
        ],
      },
      {
        id: "canteen-tables",
        name: "Canteen Tables & Institutional Dining",
        tag: "CAFETERIA & INSTITUTIONAL",
        image: {
          src: "/images/clinox/clinox-canteen-tables.jpg",
          alt: "Heavy-duty powder-coated metal-frame commercial canteen dining tables and benches",
        },
        summary:
          "Heavy-duty integrated metal-frame canteen tables and fixed-bench dining sets engineered for high-turnover corporate cafeterias, industrial canteens, food courts, and schools.",
        materials: "Powder-Coated MS / SS 304 Frames with SS, Laminate, or WPC Tops",
        applications: "Manufacturing canteens, IT parks, university dining halls, food courts",
        highlights: [
          "4, 6, and 8-seater integrated swing-seat or fixed-bench layouts",
          "Hygienic, easy-to-sanitize surfaces built for multi-shift use",
          "Floor-bolt or free-standing anti-skid base options",
        ],
      },
      {
        id: "metal-wood-hybrid",
        name: "Metal & Wooden Hybrid Furniture",
        tag: "HYBRID COLLECTION",
        image: {
          src: "/images/clinox/clinox-metal-wood.jpg",
          alt: "Metal and warm wood-slat hybrid benches, planters, and stainless litter bins",
        },
        summary:
          "Bespoke outdoor swings, loungers, plaza tables, and architectural seating pairing precision-welded steel or aluminum skeletons with seasoned Teak, Acacia, or WPC/NFC slats.",
        materials: "MS, SS, or Aluminum Frames + Teak, Acacia, or WPC/NFC",
        applications: "Hospitality venues, resort lawns, clubhouses, landscape courtyards",
        highlights: [
          "50+ architectural RAL powder-coat shades & anti-graffiti options",
          "Precision joinery combining metal strength with natural grain warmth",
          "Custom sizes fabricated to landscape architect BOQs",
        ],
      },
      {
        id: "street-lights",
        name: "Urban Street Lighting Poles & Fixtures",
        tag: "SITE ILLUMINATION",
        image: {
          src: "/images/clinox/clinox-street-lights.jpg",
          alt: "Modern dark powder-coated aluminum LED street lighting poles along a pedestrian promenade",
        },
        summary:
          "Die-cast marine-grade aluminum and galvanized steel LED & solar street light poles featuring weather-sealed gasket enclosures and high-efficiency thermal dissipation.",
        materials: "Die-Cast Marine Aluminum Housing, Hot-Dip Galvanized Steel Poles",
        applications: "Campuses, private roads, industrial parks, walkways, municipal projects",
        highlights: [
          "Dual-silicone weather sealing against heavy rain and dust",
          "High-efficiency thermal fins supporting long-term lumen stability",
          "Grid-powered LED and standalone solar-hybrid pole options",
        ],
      },
    ] satisfies ClinoxCategory[],
    climateTableSubtitle: `Engineered for intense UV exposure, heavy rainfall, and coastal salt air ${citiesLabel}.`,
    materials: [
      {
        material: "Stainless Steel (SS 304 & 316)",
        lifespan: "15–20+ years",
        maintenance: "Very Low",
        sustainability: "Recyclable steel",
        bestFor: "Coastal zones, bollards, bins & transit furniture",
      },
      {
        material: "Powder-Coated Aluminum",
        lifespan: "15–20+ years",
        maintenance: "Minimal",
        sustainability: "Recyclable aluminum",
        bestFor: "Coastal benches, pergolas, rooftops & street light housings",
      },
      {
        material: "Galvanized & Coated Mild Steel",
        lifespan: "8–12 years",
        maintenance: "Low",
        sustainability: "Recyclable steel",
        bestFor: "Public parks, bus shelters, car sheds & canteen tables",
      },
      {
        material: "WPC & NFC Composite Slats",
        lifespan: "12–20+ years",
        maintenance: "Zero oiling",
        sustainability: "Long-service composite",
        bestFor: "Hybrid metal benches, planters & weather-resistant cladding",
      },
    ] satisfies ClinoxMaterialSpec[],
    customizationOptions: [
      {
        title: "Frame Metal Selection",
        detail:
          "High-strength Mild Steel (MS), marine-grade Stainless Steel (SS 304 / SS 316), or lightweight extruded Aluminum.",
      },
      {
        title: "Slat & Cladding Finishes",
        detail:
          "UV-stabilized Wood Polymer Composite (WPC), Natural Fiber Composite (NFC), or seasoned hardwood options.",
      },
      {
        title: "50+ Architectural RAL Colors",
        detail:
          "Dual-coat powder finishes with matte, metallic, textured, and anti-graffiti options.",
      },
      {
        title: "Bespoke Layouts & Branding",
        detail:
          "Custom dimensions, curved radii, and CNC laser-cut emblems fabricated directly to your project BOQ and drawings.",
      },
    ],
    sectors: [
      "Real Estate & Planned Communities",
      "Municipal & Civic Developments",
      "Corporate Campuses & Business Parks",
      "Hospitality, Resorts & Clubhouses",
      "Industrial Plants & Employee Canteens",
      "Healthcare & Educational Institutions",
    ],
    faqs: [
      {
        q: "Can ClinoX metal urban furniture be customized to our architect's drawings?",
        a: "Yes. Every ClinoX bench, planter, bin, shelter, pergola, and canteen table can be fabricated to custom dimensions, mounting details, and 50+ RAL powder-coat shades based on your BOQ or CAD layout.",
      },
      {
        q: "Which metal and finish should we specify for coastal or high-rainfall sites?",
        a: "For coastal cities and high-humidity sites, we recommend SS 316 or marine-grade powder-coated Aluminum paired with WPC or NFC composite slats to resist corrosion, warping, and weather wear.",
      },
      {
        q: "Do you supply bulk quantities for townships, factories, and municipal projects?",
        a: `Yes. We supply bulk commercial, industrial, real-estate, and municipal projects with ${deliveryLabel}.`,
      },
      {
        q: "How do I request a specification or project quote for ClinoX?",
        a: "Share your required product categories, approximate quantities, material preference, and project location via the contact form or by calling us — every item is quoted on request.",
      },
    ] satisfies ClinoxFaq[],
  }
}
