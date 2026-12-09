export interface AirflowRange {
  cfm?: number | [number, number]
  m3h?: number | [number, number]
}

export interface ProductSpec {
  label: string
  value: string
  airflow?: AirflowRange
}

export interface ProductData {
  slug: string
  title: string
  overviewHeading: string
  tagline: string
  description: string
  longDescription: string
  image: string
  features: string[]
  specifications: ProductSpec[]
  applications: string[]
  benefits: { title: string; description: string }[]
}

export const allProducts: ProductData[] = [
  {
    slug: "air-handling-units",
    title: "Air Handling Units",
    overviewHeading: "What are Air Handling Units?",
    tagline: "Precision-engineered airflow for demanding environments",
    description:
      "Precision-engineered AHUs designed for optimal air quality, temperature control, and energy efficiency in demanding industrial environments.",
    longDescription:
      "Climora's Air Handling Units (AHUs) are the cornerstone of modern HVAC systems. Designed for industrial and commercial facilities that demand reliable, high-performance air management, our AHUs integrate seamlessly with building management systems to deliver consistent temperature, humidity, and air quality control. Built from galvanized steel with double-skin panels and thermal breaks, they minimize energy loss while maximizing airflow efficiency.",
    image: "/images/products/ahu.jpg",
    features: [
      "Double-skin insulated panels with thermal break construction",
      "EC (Electronically Commutated) fan motors for energy efficiency",
      "HEPA, bag, and panel filter options up to fine particulate grades",
      "Integrated heating and cooling coils",
      "Variable Air Volume (VAV) control compatibility",
      "BMS / SCADA integration ready",
      "Modular design for easy on-site assembly",
      "Corrosion-resistant casing for harsh environments",
    ],
    specifications: [
      {
        label: "Airflow Capacity",
        value: "500 – 200,000 CFM",
        airflow: { cfm: [500, 200000] },
      },
      { label: "Static Pressure", value: "Up to 150 mmWC" },
      { label: "Casing Material", value: "Galvanized Steel / Stainless Steel" },
      { label: "Panel Insulation", value: "50 mm PUF / Mineral Wool" },
      { label: "Filter Options", value: "Pre-filter, Bag & HEPA stages" },
      { label: "Drive Type", value: "Direct / Belt Drive" },
      { label: "Power Supply", value: "415V, 3-Phase, 50 Hz (project options available)" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Pharmaceutical & Biotech cleanrooms",
      "Hospitals & Healthcare facilities",
      "Data centers & Server rooms",
      "Food & Beverage processing plants",
      "Textile & Garment manufacturing",
      "Commercial offices & Malls",
    ],
    benefits: [
      {
        title: "Energy Efficient",
        description:
          "EC fans and VFD controls help reduce energy consumption compared to conventional fixed-speed units.",
      },
      {
        title: "Superior Air Quality",
        description:
          "Multi-stage filtration supports clean, healthy indoor air across commercial and industrial environments.",
      },
      {
        title: "Low Maintenance",
        description:
          "Easy-access panels and modular components reduce downtime and service effort significantly.",
      },
    ],
  },
  {
    slug: "air-washer-units",
    title: "Air Washer Units",
    overviewHeading: "What are Air Washer Units?",
    tagline: "Clean, humidified air for comfort and productivity",
    description:
      "Advanced air washing systems that combine humidification and air cleaning for improved indoor air quality and comfort.",
    longDescription:
      "Climora Air Washer Units use water-spray technology to simultaneously cool, humidify, and clean incoming air. Ideal for textile mills, printing presses, and large commercial spaces, they remove dust, pollen, and soluble gases while maintaining controlled humidity levels. Our air washers are designed for reliable efficiency and practical operating costs, making them well suited for process industries where humidity control is critical.",
    image: "/images/products/air-washer.jpg",
    features: [
      "Spray nozzle array for uniform water distribution",
      "SS 304 water tank with automatic level control",
      "Eliminators to prevent water carry-over",
      "Pre-filter and after-filter sections",
      "Automatic humidity control with sensors",
      "High-efficiency centrifugal / axial fans",
      "Corrosion-resistant casing",
      "Easy drain and clean-out access",
    ],
    specifications: [
      {
        label: "Airflow Capacity",
        value: "2,000 – 100,000 CFM",
        airflow: { cfm: [2000, 100000] },
      },
      { label: "Humidity Control Range", value: "40% – 95% RH" },
      { label: "Water Consumption", value: "0.5 – 5 L/min per unit" },
      { label: "Casing Material", value: "MS Powder Coated / SS 304" },
      { label: "Nozzle Material", value: "Brass / Stainless Steel" },
      { label: "Fan Type", value: "Centrifugal / Axial" },
      { label: "Power Supply", value: "415V, 3-Phase, 50 Hz" },
      { label: "Pump Head", value: "Up to 30 m" },
    ],
    applications: [
      "Textile spinning & weaving mills",
      "Printing & packaging industries",
      "Foundries & metal processing",
      "Commercial warehouses",
      "Agricultural storage facilities",
      "Paper & pulp manufacturing",
    ],
    benefits: [
      {
        title: "Dual Action: Cool & Humidify",
        description:
          "Simultaneously cools and humidifies incoming air, reducing load on refrigeration systems.",
      },
      {
        title: "Natural Air Cleaning",
        description:
          "Water spray scrubs dust, pollen, and soluble gases out of the air stream naturally.",
      },
      {
        title: "Practical Operation",
        description:
          "Lower electrical demand compared to mechanical refrigeration systems with straightforward upkeep.",
      },
    ],
  },
  {
    slug: "dehumidifiers",
    title: "Dehumidifiers",
    overviewHeading: "What are Dehumidifiers?",
    tagline: "Precise humidity control for sensitive processes",
    description:
      "Industrial-grade dehumidification systems ensuring precise humidity control for sensitive manufacturing processes.",
    longDescription:
      "Climora industrial dehumidifiers are engineered to maintain optimal humidity levels in environments where excess moisture causes product defects, equipment corrosion, or operational hazards. Available in refrigerant-based and desiccant-based configurations, our dehumidifiers serve pharmaceutical storage, food processing, electronics manufacturing, and more. With intelligent controls and remote monitoring capability, they support continuous stable conditions.",
    image: "/images/products/dehumidifier.jpg",
    features: [
      "Refrigerant-based and desiccant wheel options",
      "Digital humidity controller with tight RH control",
      "Auto-defrost cycle for low-temperature operation",
      "Continuous drainage or internal tank options",
      "Washable pre-filter for extended life",
      "Remote monitoring via BMS / RS485 Modbus",
      "Compact portable or ducted configurations",
      "Stainless steel internals for hygienic applications",
    ],
    specifications: [
      { label: "Dehumidification Capacity", value: "20 – 5,000 L/day" },
      { label: "Humidity Control", value: "30% – 90% RH" },
      { label: "Operating Temperature", value: "-20°C to +50°C" },
      { label: "Refrigerant", value: "Lower-GWP refrigerant options where project allows" },
      {
        label: "Airflow",
        value: "200 – 10,000 m³/hr",
        airflow: { m3h: [200, 10000] },
      },
      { label: "Casing", value: "Powder-Coated Steel / SS 304" },
      { label: "Power Supply", value: "230V Single / 415V Three Phase, 50 Hz" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Pharmaceutical storage & manufacturing",
      "Food & Beverage processing",
      "Electronics & PCB assembly",
      "Museums & archival storage",
      "Swimming pools & indoor water parks",
      "Construction & restoration sites",
    ],
    benefits: [
      {
        title: "Prevent Corrosion & Mold",
        description:
          "Maintains controlled humidity levels to protect equipment, products, and building structures.",
      },
      {
        title: "Precise Digital Control",
        description:
          "Digital RH sensing supports stable conditions for moisture-sensitive manufacturing processes.",
      },
      {
        title: "Year-Round Reliability",
        description:
          "Auto-defrost and wide operating temperature range support performance across seasonal climates.",
      },
    ],
  },
  {
    slug: "evaporative-cooling",
    title: "Evaporative Cooling",
    overviewHeading: "What is Evaporative Cooling?",
    tagline: "Water-evaporation cooling for open and semi-open spaces",
    description:
      "Energy-conscious cooling solutions utilizing natural evaporation processes for industrial and commercial temperature management.",
    longDescription:
      "Climora's Evaporative Cooling systems harness the natural process of water evaporation to deliver effective cooling without compressor-based refrigerants. Ideal for large open or semi-open industrial spaces like factories, warehouses, and sports arenas, our evaporative coolers provide continuous filtered outdoor air — making the workspace fresher and more comfortable.",
    image: "/images/products/evaporative.jpg",
    features: [
      "Cellulose or rigid media cooling pads",
      "Water distribution system with anti-scaling nozzles",
      "Variable speed fan motor (VFD controlled)",
      "Automatic water level float valve",
      "Built-in drain valve for easy maintenance",
      "Optional evaporative pre-cooling for chillers",
      "Louver-controlled airflow direction",
      "Refrigerant-free evaporative operation",
    ],
    specifications: [
      {
        label: "Cooling Airflow Capacity",
        value: "1,000 – 50,000 CFM",
        airflow: { cfm: [1000, 50000] },
      },
      { label: "Pad Thickness", value: "100 mm / 150 mm" },
      { label: "Water Flow Rate", value: "5 – 50 L/min" },
      { label: "Media Type", value: "Cellulose / Rigid Corrugated PVC" },
      { label: "Power Consumption", value: "0.5 – 5 kW (typical)" },
      { label: "Casing Material", value: "UV-Stabilized Plastic / GI Steel" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Factories & manufacturing plants",
      "Warehouses & logistics centers",
      "Poultry farms & greenhouses",
      "Sports arenas & event venues",
      "Outdoor industrial workspaces",
      "Pre-cooling for condensers & chillers",
    ],
    benefits: [
      {
        title: "Lower Energy Demand",
        description:
          "Uses water evaporation and fan power for significantly lower electrical draw than conventional mechanical AC.",
      },
      {
        title: "Continuous Fresh Air",
        description:
          "Continuously draws in and cools fresh outdoor air rather than recirculating stale indoor air.",
      },
      {
        title: "Refrigerant-Free Cooling",
        description:
          "Operates without chemical refrigerants, using direct water evaporation across cooling pads.",
      },
    ],
  },
  {
    slug: "fresh-air-units",
    title: "Fresh Air Units",
    overviewHeading: "What are Fresh Air Units?",
    tagline: "Continuous fresh air with energy recovery",
    description:
      "High-performance fresh air handling systems providing continuous ventilation with energy recovery capabilities.",
    longDescription:
      "Climora Fresh Air Units (FAUs) are designed to continuously introduce pre-conditioned outdoor air into occupied spaces, supporting healthy indoor environments while managing energy use. Equipped with heat recovery wheels or plate heat exchangers, they recover thermal energy from exhaust air to reduce ventilation heating and cooling loads. Ideal for offices, hospitals, malls, and hotels.",
    image: "/images/products/fresh-air.jpg",
    features: [
      "Rotary heat recovery wheel option",
      "Plate heat exchanger option for cross-flow recovery",
      "Pre-filter + fine filter multi-stage filtration",
      "Cooling and heating coil sections",
      "Variable speed supply and exhaust fans",
      "Frost protection control for cold climates",
      "Bypass damper for free cooling",
      "CO₂ / IAQ demand-controlled ventilation",
    ],
    specifications: [
      {
        label: "Fresh Air Capacity",
        value: "500 – 50,000 CFM",
        airflow: { cfm: [500, 50000] },
      },
      { label: "Heat Recovery", value: "Rotary wheel / Plate heat exchanger" },
      { label: "Filter Stages", value: "Pre-filter + Fine filter" },
      { label: "Casing Insulation", value: "50 mm PUF panels" },
      { label: "Fan Type", value: "Backward Curved EC Fan" },
      { label: "Controls", value: "Modbus RTU / BACnet compatible" },
      { label: "Power Supply", value: "415V, 3-Phase, 50 Hz" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Corporate offices & IT parks",
      "Hospitals & healthcare facilities",
      "Hotels & luxury resorts",
      "Shopping malls & retail outlets",
      "Schools & educational institutions",
      "Multi-family residential buildings",
    ],
    benefits: [
      {
        title: "Healthier Indoor Air",
        description:
          "Continuous fresh air supply dilutes CO₂, VOCs, and airborne pollutants for better occupant comfort.",
      },
      {
        title: "Energy Recovery",
        description:
          "Recovers thermal energy from exhaust air, helping reduce cooling and heating loads.",
      },
      {
        title: "Smart Demand Control",
        description:
          "CO₂ sensors adjust ventilation rates automatically, saving energy when spaces are lightly occupied.",
      },
    ],
  },
  {
    slug: "fan-coil-units",
    title: "Fan Coil Units",
    overviewHeading: "What are Fan Coil Units?",
    tagline: "Zone-level comfort control for modern buildings",
    description:
      "Compact and efficient FCUs delivering precise zone-level heating and cooling for commercial spaces.",
    longDescription:
      "Climora Fan Coil Units (FCUs) provide flexible, zone-by-zone climate control for modern commercial and residential buildings. Available in horizontal concealed, vertical floor-standing, cassette, and ducted configurations, they work with both 2-pipe and 4-pipe chilled/hot water systems. Low-noise EC motors ensure quiet operation while smart thermostats enable occupant comfort control and energy savings.",
    image: "/images/products/fcu.jpg",
    features: [
      "Available in 2-pipe and 4-pipe configurations",
      "Cassette, concealed, console, and vertical types",
      "Low-noise EC fan motors",
      "Copper tube, aluminum fin coil",
      "Washable filters",
      "3-speed fan with auto mode",
      "Compatible with smart thermostats & BMS",
      "Drain pan with overflow protection",
    ],
    specifications: [
      { label: "Cooling Capacity", value: "0.5 – 15 kW per unit" },
      {
        label: "Airflow",
        value: "150 – 2,500 m³/hr",
        airflow: { m3h: [150, 2500] },
      },
      { label: "Noise Level", value: "25 – 45 dB(A)" },
      { label: "Water Pipe Size", value: "DN15 – DN25" },
      { label: "Chilled Water Temp", value: "7°C / 12°C" },
      { label: "Hot Water Temp", value: "45°C / 40°C" },
      { label: "Power Supply", value: "230V, Single Phase, 50 Hz" },
      { label: "Control", value: "0-10V / On-Off / Modulating valve" },
    ],
    applications: [
      "Corporate offices & co-working spaces",
      "Hotels & serviced apartments",
      "Hospitals & patient rooms",
      "Retail shops & showrooms",
      "Residential apartments",
      "Server rooms (supplemental cooling)",
    ],
    benefits: [
      {
        title: "Zone-Level Control",
        description:
          "Individual control per room or zone maximizes comfort and avoids energy waste in unoccupied areas.",
      },
      {
        title: "Quiet Operation",
        description:
          "EC motors and optimized blade design deliver low-noise performance suited for offices and hotels.",
      },
      {
        title: "Easy Installation",
        description:
          "Compact, lightweight units fit into ceilings and walls with minimal structural modifications.",
      },
    ],
  },
  {
    slug: "industrial-scrubbers",
    title: "Industrial Scrubbers",
    overviewHeading: "What are Industrial Scrubbers?",
    tagline: "Process exhaust treatment for cleaner operations",
    description:
      "Industrial air treatment systems removing particulates, mists, and fumes from process exhaust streams.",
    longDescription:
      "Climora Industrial Scrubbers are robust air treatment systems designed to remove dust, fumes, mists, and gaseous contaminants from industrial exhaust streams before discharge. Available as wet scrubbers, dry scrubbers, and venturi scrubbers, they are engineered for chemical, pharmaceutical, metal processing, and waste treatment plants to help protect personnel, equipment, and surrounding environments.",
    image: "/images/products/scrubber.jpg",
    features: [
      "Wet, dry, and venturi scrubber configurations",
      "High-efficiency mist eliminators",
      "PP, FRP, or SS construction for corrosive environments",
      "Automatic pH control for wet scrubbers",
      "Variable throat venturi for variable flow",
      "Packed tower for gas absorption",
      "Integrated fan and stack assembly",
      "Custom-engineered project documentation",
    ],
    specifications: [
      {
        label: "Airflow Capacity",
        value: "1,000 – 200,000 m³/hr",
        airflow: { m3h: [1000, 200000] },
      },
      { label: "Scrubbing Stages", value: "Single / Multi-stage packed tower & venturi" },
      { label: "Material of Construction", value: "PP / FRP / SS 316L" },
      { label: "Operating Temperature", value: "Up to 200°C" },
      { label: "Inlet Dust Load", value: "Up to 50 g/Nm³" },
      { label: "Pressure Drop", value: "50 – 500 mmWC" },
      { label: "pH Control Range", value: "2 – 12" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Chemical & petrochemical plants",
      "Pharmaceutical API manufacturing",
      "Fertilizer & pesticide production",
      "Metal plating & surface treatment",
      "Incineration & waste treatment",
      "Cement & ceramic manufacturing",
    ],
    benefits: [
      {
        title: "Emission Control",
        description:
          "Designed to capture particulates, acid mists, and process fumes from industrial exhaust streams.",
      },
      {
        title: "Worker Safety",
        description:
          "Removes hazardous fumes and airborne particles at source, supporting safer plant operations.",
      },
      {
        title: "Corrosion-Resistant Build",
        description:
          "FRP, PP, and stainless steel construction handles aggressive acids, alkalis, and elevated exhaust temperatures.",
      },
    ],
  },
  {
    slug: "clean-room-systems",
    title: "Clean Room Systems",
    overviewHeading: "What are Clean Room Systems?",
    tagline: "Controlled environments for contamination-sensitive production",
    description:
      "Complete cleanroom HVAC solutions engineered for pharmaceutical and semiconductor facilities.",
    longDescription:
      "Climora delivers end-to-end cleanroom HVAC systems — from airflow engineering and equipment supply to installation support and commissioning. Our cleanroom packages provide precisely controlled temperature, humidity, pressure differentials, and multi-stage HEPA/ULPA filtration. We serve pharmaceutical, biotech, semiconductor, and medical device manufacturers that require disciplined environmental control.",
    image: "/images/products/cleanroom.jpg",
    features: [
      "HEPA / ULPA terminal filter units",
      "Laminar flow supply air distribution",
      "Pressure cascade control (positive / negative)",
      "Temperature and relative humidity control accuracy",
      "Hygienic flush construction materials",
      "Stainless steel flush panels and coved corners",
      "Continuous particle monitoring integration",
      "Project submittal and commissioning documentation",
    ],
    specifications: [
      { label: "Airflow Design", value: "Laminar & turbulent flow configurations" },
      { label: "Filter Type", value: "HEPA / ULPA terminal filtration" },
      { label: "Air Changes per Hour", value: "Project-specific ACH design" },
      { label: "Temperature Control", value: "18°C – 25°C ± 0.5°C" },
      { label: "Humidity Control", value: "30% – 60% RH ± 2%" },
      { label: "Pressure Differential", value: "5 – 20 Pa between zones" },
      { label: "Panel Options", value: "Flush GI / Stainless Steel modular panels" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Pharmaceutical tablet & sterile manufacturing",
      "Biotech & vaccine production",
      "Semiconductor & microelectronics fabrication",
      "Medical device assembly",
      "Aerospace component manufacturing",
      "Research laboratories & containment rooms",
    ],
    benefits: [
      {
        title: "Submittal-Ready Engineering",
        description:
          "Detailed project submittals and commissioning support tailored to your facility protocols.",
      },
      {
        title: "Particulate Control",
        description:
          "Terminal HEPA/ULPA filtration and laminar airflow support strict contamination control.",
      },
      {
        title: "Coordinated Delivery",
        description:
          "From airflow design to system commissioning — Climora coordinates the cleanroom HVAC scope.",
      },
    ],
  },
  {
    slug: "ventilation-systems",
    title: "Ventilation Systems",
    overviewHeading: "What are Ventilation Systems?",
    tagline: "Engineered airflow for factories and commercial buildings",
    description:
      "Comprehensive ventilation engineering for factories, warehouses, and commercial buildings.",
    longDescription:
      "Climora provides complete mechanical ventilation solutions covering supply air, exhaust air, and make-up air systems for industrial and commercial facilities. Our ventilation designs address thermal comfort, fume dilution, and smoke extraction requirements. Whether it is a high-bay factory requiring air circulation or an enclosed garage requiring jet fans, Climora engineers the right solution for every application.",
    image: "/images/products/ventilation.jpg",
    features: [
      "Axial, centrifugal, and mixed-flow fan options",
      "Duct design and pressure drop optimization",
      "Smoke extraction and high-temperature duct options",
      "Garage jet fan ventilation systems",
      "Roof-mounted extract and supply units",
      "Louver and damper systems for airflow control",
      "Natural and hybrid ventilation integration",
      "Energy recovery from exhaust streams",
    ],
    specifications: [
      {
        label: "Airflow Range",
        value: "500 – 500,000 m³/hr",
        airflow: { m3h: [500, 500000] },
      },
      { label: "Fan Types", value: "Axial / Centrifugal / Mixed Flow" },
      { label: "Static Pressure", value: "Up to 200 mmWC" },
      { label: "Duct Material", value: "GI / SS / FRP / Spiral" },
      { label: "High-Temp Options", value: "Project-specific smoke extract assemblies" },
      { label: "Noise Control", value: "Silencers & vibration isolators" },
      { label: "Drive", value: "Direct / Belt / VFD" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Industrial factories & manufacturing plants",
      "Underground parking structures",
      "Warehouses & cold storage",
      "Commercial kitchens",
      "Tunnel & transit ventilation",
      "Atrium & high-rise air movement",
    ],
    benefits: [
      {
        title: "Project-Specific Engineering",
        description:
          "Systems engineered to match your facility layout, airflow volume, and local code requirements.",
      },
      {
        title: "Energy Optimized",
        description:
          "VFD-controlled fans and demand-based controls help cut energy consumption significantly.",
      },
      {
        title: "Custom Engineered",
        description:
          "Every system is sized and modeled to the specific layout and thermal load of your facility.",
      },
    ],
  },
  {
    slug: "exhaust-units",
    title: "Exhaust Units",
    overviewHeading: "What are Exhaust Units?",
    tagline: "Powerful extraction to keep your space clean and safe",
    description:
      "High-performance exhaust units designed to efficiently remove stale air, heat, fumes, and contaminants from industrial and commercial spaces.",
    longDescription:
      "Climora Exhaust Units are purpose-built to remove heat, moisture, odors, and airborne contaminants from industrial and commercial environments. Available as inline, roof-mounted, wall-mounted, and ducted configurations, they work as standalone extract systems or as part of a complete supply-and-extract ventilation strategy. With robust motor options and weather-resistant casings, Climora exhaust units are built for continuous, reliable operation even in harsh conditions.",
    image: "/images/products/exhaust-unit.jpg",
    features: [
      "Roof, wall, and inline mounting configurations",
      "Backward-curved and axial impeller designs",
      "Variable frequency drive (VFD) speed control",
      "Weather-resistant aluminum / GI / FRP casing",
      "Integrated backdraft damper",
      "Low-noise operation with vibration-isolated mounts",
      "High-temperature models (up to 200°C)",
      "Special-duty options for demanding environments",
    ],
    specifications: [
      {
        label: "Airflow Capacity",
        value: "200 – 100,000 m³/hr",
        airflow: { m3h: [200, 100000] },
      },
      { label: "Static Pressure", value: "Up to 100 mmWC" },
      { label: "Casing Material", value: "GI / Aluminum / FRP / SS" },
      { label: "Motor Type", value: "IE3 / EC Motor" },
      { label: "Max Operating Temp", value: "Up to 200°C (special models)" },
      { label: "Noise Level", value: "45 – 75 dB(A) at 1m" },
      { label: "Power Supply", value: "230V / 415V, 50 Hz" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Commercial kitchens & restaurants",
      "Industrial workshops & factories",
      "Parking structures & basements",
      "Chemical storage & handling areas",
      "Restroom & locker room extraction",
      "Paint booths & spray areas",
    ],
    benefits: [
      {
        title: "Reliable Extraction",
        description:
          "Robust motors and weather-resistant casings support continuous, dependable operation.",
      },
      {
        title: "Safe Environments",
        description:
          "Removes fumes, heat, and contaminants at source — protecting personnel and equipment.",
      },
      {
        title: "Flexible Configurations",
        description:
          "Roof, wall, or inline options adapt to any building layout with minimal structural changes.",
      },
    ],
  },
  {
    slug: "biogas-dehumidifier-refrigerated-type",
    title: "Biogas Dehumidifier – Refrigerated Type",
    overviewHeading: "What is a Refrigerated Biogas Dehumidifier?",
    tagline: "Moisture removal and engine protection for raw biogas streams",
    description:
      "Refrigerated biogas dehumidifiers engineered to condense and remove water vapor from raw biogas before it enters gas engines, protecting against corrosion and cavitation while improving combustion quality.",
    longDescription:
      "Climora's Refrigerated Biogas Dehumidifier lowers the inlet biogas temperature to a controlled level to condense and trap entrained water vapor before the gas enters a gas engine or downstream conditioning stage. By removing excess moisture early, it protects engines from corrosion and cavitation, extends equipment service life, and improves biogas combustion quality. Built in stainless steel as a fully automatic, single skid-mounted unit with air-cooled or water-cooled condenser options, it delivers reliable drying with very low pressure drop.",
    image: "/images/products/biogas-dehumidifier-refrigerated.jpg",
    features: [
      "Air-cooled and water-cooled condenser options",
      "Fully automatic, single skid-mounted design for easy installation",
      "Dew point up to 3°C (ATM)",
      "Very low gas-side pressure drop",
      "Protects gas engines from corrosion and cavitation",
      "Non-ozone-depleting refrigerant system",
      "Stainless steel (SS) construction for corrosive biogas service",
      "Low operational and maintenance cost with user-friendly controls",
      "Safe and reliable continuous operation",
    ],
    specifications: [
      { label: "Operation", value: "Automatic" },
      { label: "Design", value: "Customized" },
      { label: "Capacity", value: "300 to 2,000 Nm³/hr" },
      { label: "Operating Pressure", value: "0.1 to 0.3 kg/cm²(g)" },
      { label: "Inlet Biogas Temperature", value: "Up to 40°C" },
      { label: "Outlet Relative Humidity", value: "Less than 60%" },
      { label: "Dew Point", value: "Up to 3°C (ATM)" },
      { label: "Condenser Type", value: "Water Cooled / Air Cooled" },
      { label: "Material of Construction (MOC)", value: "Stainless Steel" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Sugar industries & distilleries",
      "Breweries & wineries",
      "Dehydration of landfill gas",
      "Wastewater & sewage treatment plants",
      "Biogas gas engines & power generation",
      "Organic waste-to-energy plants",
    ],
    benefits: [
      {
        title: "Protects Gas Engines",
        description:
          "Removes condensed water vapor before biogas enters engines, extending engine lifespan by preventing corrosion and cavitation.",
      },
      {
        title: "Better Combustion Quality",
        description:
          "Delivers drier biogas (< 60% RH) for cleaner, more stable combustion efficiency across gas engines and boilers.",
      },
      {
        title: "Single-Skid Simplicity",
        description:
          "Fully automatic, single skid-mounted stainless steel package reduces installation effort and ongoing maintenance costs.",
      },
    ],
  },
  {
    slug: "biogas-dryer-heatless-type",
    title: "Biogas Dryer – Heatless Type",
    overviewHeading: "What is a Heatless Type Biogas Dryer?",
    tagline: "Twin-tower molecular sieve drying for CBG and industrial biogas",
    description:
      "Desiccant-based twin-tower heatless biogas dryers utilizing special-grade molecular sieves to achieve low dew points down to -40°C for CBG bottling and pipeline protection.",
    longDescription:
      "Biogas must be dried thoroughly because water in liquid or vapor form causes corrosion, cavitation, and freezing in pipelines and downstream equipment, and a low dew point is essential before filling Compressed Bio-Gas (CBG) into cylinders. Climora's Heatless Biogas Dryer is a twin-tower desiccant system packed with special-grade molecular sieves. While one tower performs adsorption drying, the second tower regenerates on a timed cycle, ensuring uninterrupted, fully automatic dry biogas output.",
    image: "/images/products/biogas-dryer-heatless.jpg",
    features: [
      "Suitable for all types of biogas",
      "Twin-tower desiccant design with special-grade molecular sieves",
      "Fully automatic cycle operation",
      "Single skid-mounted assembly for easy installation",
      "Dew point achievement up to -40°C (ATM)",
      "Quick dew point achievement on start-up",
      "Low operational and maintenance cost",
      "User-friendly operation, safe and reliable performance",
    ],
    specifications: [
      { label: "Operation", value: "Automatic" },
      { label: "Design", value: "Customized" },
      { label: "Capacity", value: "200 to 3,000 Nm³/hr" },
      { label: "Operating Pressure", value: "5 to 15 kg/cm²(g)" },
      { label: "Inlet Biogas Temperature", value: "Up to 30°C" },
      { label: "Dew Point", value: "-40°C (ATM)" },
      { label: "Type", value: "Twin Tower (Molecular Sieve Desiccant)" },
      { label: "Installation", value: "Single Skid Mounted" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Compressed Bio-Gas (CBG) plants",
      "Sugar industries",
      "Breweries & wineries",
      "Dehumidification of landfill gas",
      "Wastewater treatment plants",
      "Industrial biogas distribution pipelines",
    ],
    benefits: [
      {
        title: "CBG-Grade Dew Point (-40°C)",
        description:
          "Reaches low dew points rapidly to prevent freezing, corrosion, and moisture carry-over prior to CBG cylinder filling.",
      },
      {
        title: "Uninterrupted Twin-Tower Cycle",
        description:
          "Alternating drying and regeneration towers deliver continuous dry biogas automatically per the preset time cycle.",
      },
      {
        title: "Simple & Low Maintenance",
        description:
          "The straightforward heatless desiccant architecture keeps operational overhead and routine service minimal.",
      },
    ],
  },
  {
    slug: "biogas-dryer-externally-heated-type",
    title: "Biogas Dryer – Externally Heated Type",
    overviewHeading: "What is an Externally Heated Biogas Dryer?",
    tagline: "Deep dew point desiccant drying with ultra-low biogas purge loss",
    description:
      "Advanced twin-tower externally heated desiccant biogas dryers using dry hot biogas regeneration to achieve dew points down to -60°C with very low purge loss.",
    longDescription:
      "Climora's Externally Heated Biogas Dryer is an advanced, improvised twin-tower desiccant system equipped with an external pre-installed heater. Designed to meet strict low-dew-point requirements for Compressed Bio-Gas (CBG) and industrial pipelines while preserving gas yield, it regenerates the desiccant bed using dry, hot biogas—dramatically reducing biogas purge loss compared to standard heatless dryers and achieving dew points down to -60°C (ATM) with consistent performance.",
    image: "/images/products/biogas-dryer-externally-heated.jpg",
    features: [
      "Suitable for all types of biogas",
      "Twin-tower desiccant dryer with external pre-installed heater",
      "Desiccant regeneration via dry hot biogas",
      "Very low biogas purge loss compared to heatless dryers",
      "Dew point achievement up to -60°C (ATM)",
      "Fully automatic operation & single skid-mounted installation",
      "Quick dew point achievement & consistent performance",
      "Low operational cost, user-friendly maintenance, safe and reliable",
    ],
    specifications: [
      { label: "Operation", value: "Automatic" },
      { label: "Design", value: "Customized" },
      { label: "Capacity", value: "200 to 3,000 Nm³/hr" },
      { label: "Operating Pressure", value: "5 to 15 kg/cm²(g)" },
      { label: "Inlet Biogas Temperature", value: "Up to 30°C" },
      { label: "Dew Point", value: "-40°C (-60°C possible on request)" },
      { label: "Type", value: "Twin Tower with External Heater" },
      { label: "Purge Loss", value: "Very Low (Hot Biogas Regeneration)" },
      { label: "Pricing", value: "Quoted on request" },
    ],
    applications: [
      "Compressed Bio-Gas (CBG) plants",
      "Sugar industries",
      "Breweries & wineries",
      "Dehumidification of landfill gas",
      "Wastewater treatment plants",
      "High-efficiency biogas upgrading lines",
    ],
    benefits: [
      {
        title: "Very Low Biogas Purge Loss",
        description:
          "Regenerating desiccant with externally heated dry biogas minimizes gas loss and maximizes net CBG output.",
      },
      {
        title: "Deep Dew Point Performance",
        description:
          "Achieves -40°C standard and up to -60°C atmospheric dew point on request for demanding CBG and pipeline standards.",
      },
      {
        title: "Consistent Automated Duty",
        description:
          "Single skid-mounted package with automatic cycling delivers stable, low-maintenance drying under continuous plant operation.",
      },
    ],
  },
]

export function getProductBySlug(slug: string): ProductData | undefined {
  return allProducts.find((p) => p.slug === slug)
}
