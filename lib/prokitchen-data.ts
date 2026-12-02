export interface ProKitchenItem {
  name: string
  detail: string
  image: string
}

export interface ProKitchenCategory {
  number: string
  id: string
  shortLabel: string
  title: string
  intro: string
  items: ProKitchenItem[]
  alsoAvailable?: string
}

export const prokitchenHero = {
  image: "/images/prokitchen/00-prokitchen-hero.jpeg",
  heading: "Climora ProKitchen",
  subheading: "Commercial Kitchen Equipment",
  chips: [
    "15+ equipment categories",
    "Custom sizes across the range",
    "Kitchen layout and design support",
  ],
}

export const prokitchenTeaser = {
  eyebrow: "CLIMORA PROKITCHEN",
  heading: "Commercial kitchen equipment, planned as one package",
  body: "Commercial kitchen equipment for restaurants, hotels, hospitals, canteens, bakeries and caterers - cooking, bulk production, preparation, refrigeration, warewashing and service, planned around your menu, your volume and your space.",
  chips: prokitchenHero.chips,
  featuredPhotos: [
    {
      name: "Four Burner Cooking Range",
      image: "/images/prokitchen/01-cooking-ranges--four-burner-cooking-range.jpeg",
    },
    {
      name: "Square Tandoor With Wheels",
      image: "/images/prokitchen/02-tandoor-hot-plates--square-tandoor-with-wheels.jpeg",
    },
    {
      name: "Tilting Type Bulk Cooker",
      image: "/images/prokitchen/03-bulk-cooking--tilting-type-bulk-cooker.jpeg",
    },
    {
      name: "Idli Steamer",
      image: "/images/prokitchen/04-steamers--idli-steamer.jpeg",
    },
    {
      name: "Conveyor Dish Washer",
      image: "/images/prokitchen/10-wash-area--conveyor-dish-washer.jpeg",
    },
    {
      name: "Deck Oven (Gas / Electric)",
      image: "/images/prokitchen/12-bakery--deck-oven-gas-electric.jpeg",
    },
  ],
}

export const prokitchenCategories: ProKitchenCategory[] = [
  {
    number: "01",
    id: "cooking-ranges",
    shortLabel: "01 · Cooking ranges",
    title: "01 · Cooking ranges",
    intro:
      "Cooking equipment is the basic requirement of every kitchen. The range includes cooking burners, chapati puffers, bulk cooking equipment, hot plates and tandoors - with efficient blue-flame technology burners, a superior No. 4 matte finish, rounded edges, larger waste trays, heavy-duty cast iron pan supports, standard-quality needle control valves and a rugged structure. Customization is available as per requirement.",
    items: [
      {
        name: "Single Burner Cooking Range",
        detail: "One burner, undershelf storage",
        image: "/images/prokitchen/01-cooking-ranges--single-burner-cooking-range.jpeg",
      },
      {
        name: "Two Burner Cooking Range",
        detail: "Two burners, undershelf storage",
        image: "/images/prokitchen/01-cooking-ranges--two-burner-cooking-range.jpeg",
      },
      {
        name: "Three Burner Cooking Range",
        detail: "Three burners for the main line",
        image: "/images/prokitchen/01-cooking-ranges--three-burner-cooking-range.jpeg",
      },
      {
        name: "Three Burner Chinese Range",
        detail: "Wok burners for high-heat cooking",
        image: "/images/prokitchen/01-cooking-ranges--three-burner-chinese-range.jpeg",
      },
      {
        name: "Four Burner Cooking Range",
        detail: "Four burners, undershelf storage",
        image: "/images/prokitchen/01-cooking-ranges--four-burner-cooking-range.jpeg",
      },
      {
        name: "Four Burner With U/C Oven",
        detail: "Four burners over an undercounter oven",
        image: "/images/prokitchen/01-cooking-ranges--four-burner-with-u-c-oven.jpeg",
      },
    ],
  },
  {
    number: "02",
    id: "tandoor-hot-plates",
    shortLabel: "02 · Tandoor & hot plates",
    title: "02 · Tandoor, chapati, dosa and hot plates",
    intro:
      "Tandoors and chapati puffers anchor the bread station, and dosa plates and hot plates complete the griddle line - the specialty equipment Indian restaurants and caterers ask for by name, in India and across the US.",
    items: [
      {
        name: "Sizzler Plate Warmer Range",
        detail: "Keeps sizzler plates ready for service",
        image: "/images/prokitchen/02-tandoor-hot-plates--sizzler-plate-warmer-range.jpeg",
      },
      {
        name: "Dim-Sum Range",
        detail: "Steaming station for dim sum service",
        image: "/images/prokitchen/02-tandoor-hot-plates--dim-sum-range.jpeg",
      },
      {
        name: "Square Tandoor With Wheels",
        detail: "Charcoal / gas operated",
        image: "/images/prokitchen/02-tandoor-hot-plates--square-tandoor-with-wheels.jpeg",
      },
      {
        name: "Drum Tandoor",
        detail: "Charcoal / gas operated",
        image: "/images/prokitchen/02-tandoor-hot-plates--drum-tandoor.jpeg",
      },
      {
        name: "Chapati Plate With Puffer",
        detail: "With back splash",
        image: "/images/prokitchen/02-tandoor-hot-plates--chapati-plate-with-puffer.jpeg",
      },
      {
        name: "Table Top Hot Plate, Electric",
        detail: "Teflon coated plate",
        image: "/images/prokitchen/02-tandoor-hot-plates--table-top-hot-plate-electric.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: revolving chapati plate with puffer, electric chapati plate, chapati plate with puffer, dosa plate (gas operated), hot plate, and griddle plate - half griddle half plain or full griddle.",
  },
  {
    number: "03",
    id: "bulk-cooking",
    shortLabel: "03 · Bulk cooking",
    title: "03 · Bulk cooking and stock pot stoves",
    intro:
      "Bulk cooking equipment is built for volume: insulated double bodies, heavy-duty burners, standard gear-box tilting, easy movement and a water inlet point on the tilting models.",
    items: [
      {
        name: "Tilting Type Bulk Cooker",
        detail: "Capacity: 50, 100, 150, 200, 300, 500 and 1,000 liters",
        image: "/images/prokitchen/03-bulk-cooking--tilting-type-bulk-cooker.jpeg",
      },
      {
        name: "Tilting Type Bratt Pan",
        detail: "Capacity: 50, 100, 150, 200, 250, 300 and 500 liters; thick bottom plate",
        image: "/images/prokitchen/03-bulk-cooking--tilting-type-bratt-pan.jpeg",
      },
      {
        name: "Single Burner Bulk Cooking Range",
        detail: "Low height",
        image: "/images/prokitchen/03-bulk-cooking--single-burner-bulk-cooking-range.jpeg",
      },
      {
        name: "Two Burner Bulk Cooking Range",
        detail: "Low height",
        image: "/images/prokitchen/03-bulk-cooking--two-burner-bulk-cooking-range.jpeg",
      },
      {
        name: "Three Burner Bulk Cooking Range",
        detail: "Low height",
        image: "/images/prokitchen/03-bulk-cooking--three-burner-bulk-cooking-range.jpeg",
      },
      {
        name: "Kadai Fryer (Ele / Gas)",
        detail: "Wok-style bulk frying",
        image: "/images/prokitchen/03-bulk-cooking--kadai-fryer-ele-gas.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: Stock pot stoves: 12 x 12 in, 15 x 15 in, 18 x 18 in, 21 x 21 in and 24 x 24 in. Customized sizes also available.",
  },
  {
    number: "04",
    id: "steamers",
    shortLabel: "04 · Steamers",
    title: "04 · Steamers - idli, dhokla, khaman, dough",
    intro:
      "One steamer family covers idli, dhokla, khaman and dough, gas operated or electric operated, with tray sizes for every batch. Customized sizes are available.",
    items: [
      {
        name: "Idli Steamer",
        detail: "54 idlis (6 trays), 72 (6/8 trays), 96 (8 trays), 120 (10 trays)",
        image: "/images/prokitchen/04-steamers--idli-steamer.jpeg",
      },
      {
        name: "Dhokla Steamer",
        detail: "6 / 8 / 10 / 12 / 18 trays capacity",
        image: "/images/prokitchen/04-steamers--dhokla-steamer.jpeg",
      },
      {
        name: "Khaman and Dough Steamers",
        detail: "Khaman 6 / 8 / 10 trays; dough 10 / 18 trays",
        image: "/images/prokitchen/04-steamers--khaman-and-dough-steamers.jpeg",
      },
      {
        name: "Idli Tray",
        detail: "9 idlis per tray, 12 x 12 in; 12 per tray, 18 x 14 in",
        image: "/images/prokitchen/04-steamers--idli-tray.jpeg",
      },
      {
        name: "Dhokla and Khaman Trays",
        detail: "Dhokla 12 x 12 x 1 in; khaman 12 x 12 x 2.5 in",
        image: "/images/prokitchen/04-steamers--dhokla-and-khaman-trays.jpeg",
      },
      {
        name: "Dough Steamer Tray",
        detail: "16 x 18 x 1 in",
        image: "/images/prokitchen/04-steamers--dough-steamer-tray.jpeg",
      },
    ],
  },
  {
    number: "05",
    id: "bain-marie-service",
    shortLabel: "05 · Bain marie & service",
    title: "05 · Bain marie and service",
    intro:
      "A bain marie is used to maintain the temperature of foods in industrial canteens, hospitals, dining halls, restaurants and quick-serving food hubs - at the pass, on the counter, or built into the service line.",
    items: [
      {
        name: "Hot Bain Marie For Canteen",
        detail: "With or without service railing",
        image: "/images/prokitchen/05-bain-marie-service--hot-bain-marie-for-canteen.jpeg",
      },
      {
        name: "Service Counter",
        detail: "With front side railing",
        image: "/images/prokitchen/05-bain-marie-service--service-counter.jpeg",
      },
      {
        name: "Hot Bain Marie",
        detail: "With sneeze guard",
        image: "/images/prokitchen/05-bain-marie-service--hot-bain-marie.jpeg",
      },
      {
        name: "Hot Salad Counter",
        detail: "For the cold-and-hot service line",
        image: "/images/prokitchen/05-bain-marie-service--hot-salad-counter.jpeg",
      },
      {
        name: "Table Top Bain Marie",
        detail: "Countertop holding",
        image: "/images/prokitchen/05-bain-marie-service--table-top-bain-marie.jpeg",
      },
      {
        name: "Hot Bain Marie, Round Container",
        detail: "Gas operated / electric operated",
        image: "/images/prokitchen/05-bain-marie-service--hot-bain-marie-round-container.jpeg",
      },
    ],
    alsoAvailable: "Also available: hot bain marie, all side open.",
  },
  {
    number: "06",
    id: "preparation",
    shortLabel: "06 · Preparation",
    title: "06 · Preparation machines",
    intro:
      "Preparation equipment handles the basics behind every dish - cutting, chopping, liquid mixing and binding flour - before cooking starts.",
    items: [
      {
        name: "Pulverizer Machine",
        detail: "1, 1.5 and 2 HP single phase; 3 and 5 HP three phase",
        image: "/images/prokitchen/06-preparation--pulverizer-machine.jpeg",
      },
      {
        name: "Dough Kneader Machine",
        detail: "5, 10, 15, 20, 25, 30 and 40 kg; customization available",
        image: "/images/prokitchen/06-preparation--dough-kneader-machine.jpeg",
      },
      {
        name: "Wet Grinder Machine",
        detail: "5, 7, 10, 15 and 20 liters; customization available",
        image: "/images/prokitchen/06-preparation--wet-grinder-machine.jpeg",
      },
      {
        name: "Potato Peeler Machine",
        detail: "10, 15, 20 and 25 kg; customization available",
        image: "/images/prokitchen/06-preparation--potato-peeler-machine.jpeg",
      },
      {
        name: "Vegetable Cutting Machine",
        detail: "High-volume slicing and dicing",
        image: "/images/prokitchen/06-preparation--vegetable-cutting-machine.jpeg",
      },
      {
        name: "Industrial Mixer, Stainless Steel",
        detail: "3 liters and 5 liters",
        image: "/images/prokitchen/06-preparation--industrial-mixer-stainless-steel.jpeg",
      },
    ],
  },
  {
    number: "07",
    id: "work-tables",
    shortLabel: "07 · Work tables",
    title: "07 · Work tables and cabinets",
    intro:
      "Work tables are used for cutting vegetables, fruits and tubers, and cabinets store them properly. Work tables and cabinets are made as per the requirement of the customer.",
    items: [
      {
        name: "Work Table With 2 U/S",
        detail: "Undershelves for storage",
        image: "/images/prokitchen/07-work-tables--work-table-with-2-u-s.jpeg",
      },
      {
        name: "Work Table With Sink",
        detail: "Prep and wash in one station",
        image: "/images/prokitchen/07-work-tables--work-table-with-sink.jpeg",
      },
      {
        name: "Pick Up Table With Covering",
        detail: "For the pass",
        image: "/images/prokitchen/07-work-tables--pick-up-table-with-covering.jpeg",
      },
      {
        name: "Work Table With Drawers and Doors",
        detail: "Enclosed storage",
        image: "/images/prokitchen/07-work-tables--work-table-with-drawers-and-doors.jpeg",
      },
      {
        name: "Work Table With Sliding Doors",
        detail: "Space-saving access",
        image: "/images/prokitchen/07-work-tables--work-table-with-sliding-doors.jpeg",
      },
      {
        name: "Work Table With U/C Tray Stacking Rack",
        detail: "Undercounter tray storage",
        image: "/images/prokitchen/07-work-tables--work-table-with-u-c-tray-stacking-rack.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: work table with covering, pick up with U/S and O/S, pick up table with BM, wall mounted shelf, wall rack with three shelves, and side table with U/S and O/S.",
  },
  {
    number: "08",
    id: "racks-trolleys",
    shortLabel: "08 · Racks & trolleys",
    title: "08 · Racks and trolleys",
    intro:
      "Racks place utensils used in the kitchen in the right place, and trolleys move them from one place to another easily. Trolleys also store spices, cereals, potatoes, onions, dishes and other utensils.",
    items: [
      {
        name: "Storage Rack",
        detail: "Plain and perforated",
        image: "/images/prokitchen/08-racks-trolleys--img102.jpeg",
      },
      {
        name: "Vegetable Rack",
        detail: "Open shelving for produce",
        image: "/images/prokitchen/08-racks-trolleys--img103.jpeg",
      },
      {
        name: "Dunnage Rack",
        detail: "Off-floor bulk storage",
        image: "/images/prokitchen/08-racks-trolleys--dunnage-rack.jpeg",
      },
      {
        name: "Masala Trolley",
        detail: "Spice storage on wheels",
        image: "/images/prokitchen/08-racks-trolleys--masala-trolley.jpeg",
      },
      {
        name: "Vegetable Crate Rack",
        detail: "With wheels / without wheels",
        image: "/images/prokitchen/08-racks-trolleys--vegetable-crate-rack.jpeg",
      },
      {
        name: "Dish Clearance Trolley",
        detail: "Clears tables and the pass",
        image: "/images/prokitchen/08-racks-trolleys--dish-clearance-trolley.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: onion potato bin, GN pan rack / trolley, storage bin, platform trolley, tea snack trolley, dish stacking trolley, tea serving trolley, hot food trolley and utility trolley.",
  },
  {
    number: "09",
    id: "refrigeration",
    shortLabel: "09 · Refrigeration",
    title: "09 · Refrigeration",
    intro:
      "Cold storage for operations of every size: vertical chillers and freezers, undercounter refrigerators, deep freezers, makelines, water coolers, salad bars, ice cube machines and cold rooms.",
    items: [
      {
        name: "Four Door Vertical Chiller",
        detail: "Static cooling and air ventilated available; chiller and freezer",
        image: "/images/prokitchen/09-refrigeration--four-door-vertical-chiller.jpeg",
      },
      {
        name: "Two Door Vertical Refrigerator",
        detail: "Static cooling and air ventilated available; chiller and freezer",
        image: "/images/prokitchen/09-refrigeration--two-door-vertical-refrigerator.jpeg",
      },
      {
        name: "Undercounter Refrigerator",
        detail: "Static cooling and air ventilated available; chiller and freezer",
        image: "/images/prokitchen/09-refrigeration--undercounter-refrigerator.jpeg",
      },
      {
        name: "Pizza Makeline With U/C Refrigerator",
        detail: "Single row / double row",
        image: "/images/prokitchen/09-refrigeration--pizza-makeline-with-u-c-refrigerator.jpeg",
      },
      {
        name: "Salad Bar",
        detail: "Custom size available",
        image: "/images/prokitchen/09-refrigeration--salad-bar.jpeg",
      },
      {
        name: "Cold Bain Marie",
        detail: "Custom size available",
        image: "/images/prokitchen/09-refrigeration--cold-bain-marie.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: chest type deep freezer (hard top and glass top), glass door visi cooler (single and double door), back bar chiller (double and three door), water cooler (15 to 300 liters) and ice cube machine (10 to 300 kg per 24 hours).",
  },
  {
    number: "10",
    id: "wash-area",
    shortLabel: "10 · Wash area",
    title: "10 · Wash area and dishwashers",
    intro:
      "The wash area range includes sink units, landing tables, utility racks, dishwashers and accessories, drainage trenches and grease chambers - the full warewashing run from soiled landing to clean exit.",
    items: [
      {
        name: "Soiled Dish Landing Table",
        detail: "With and without overhead shelf",
        image: "/images/prokitchen/10-wash-area--soiled-dish-landing-table.jpeg",
      },
      {
        name: "Single Sink Unit",
        detail: "Wash area staple",
        image: "/images/prokitchen/10-wash-area--single-sink-unit.jpeg",
      },
      {
        name: "Three Sink Unit",
        detail: "Wash, rinse, sanitize",
        image: "/images/prokitchen/10-wash-area--three-sink-unit.jpeg",
      },
      {
        name: "Undercounter Dish Washer",
        detail: "Compact warewashing",
        image: "/images/prokitchen/10-wash-area--undercounter-dish-washer.jpeg",
      },
      {
        name: "Hood Type Dish Washer",
        detail: "Pass-through volume",
        image: "/images/prokitchen/10-wash-area--hood-type-dish-washer.jpeg",
      },
      {
        name: "Conveyor Dish Washer",
        detail: "Highest throughput",
        image: "/images/prokitchen/10-wash-area--conveyor-dish-washer.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: clean dish landing table, waste dish collection trolley, two and three sink units, pot wash sink, dish and pot racks, pre-rinse spray and table, exit table, drain troughs, trench covers and grease chambers.",
  },
  {
    number: "11",
    id: "dining",
    shortLabel: "11 · Dining & seating",
    title: "11 · Dining tables and seating",
    intro:
      "Dining tables are of paramount importance in canteens, cafes, fast food outlets and dining halls. The range covers different dining tables and chairs for every format.",
    items: [
      {
        name: "Dining Table With Folding Stools",
        detail: "4 / 6 / 8 / 10 seater capacity",
        image: "/images/prokitchen/11-dining--dining-table-with-folding-stools.jpeg",
      },
      {
        name: "Dining Table",
        detail: "Stainless steel / marble / wooden MDF top",
        image: "/images/prokitchen/11-dining--dining-table.jpeg",
      },
      {
        name: "SS Chair",
        detail: "Stainless seating",
        image: "/images/prokitchen/11-dining--img128.jpeg",
      },
      {
        name: "SS Stools",
        detail: "Stackable seating",
        image: "/images/prokitchen/11-dining--img129.jpeg",
      },
      {
        name: "SS Dining Table With Bench",
        detail: "Bench seating for canteens",
        image: "/images/prokitchen/11-dining--ss-dining-table-with-bench.jpeg",
      },
      {
        name: "SS Table With Bench",
        detail: "Compact dining set",
        image: "/images/prokitchen/11-dining--ss-table-with-bench.jpeg",
      },
    ],
  },
  {
    number: "12",
    id: "bakery",
    shortLabel: "12 · Bakery & display",
    title: "12 · Bakery and pastry display",
    intro:
      "Bakery equipment is used in the manufacture of large-scale bakery dishes such as bread, cookies, cakes, pastries, pies and brownies - and display counters preserve them at the proper temperature.",
    items: [
      {
        name: "Deck Oven (Gas / Electric)",
        detail: "Single deck, double deck and triple deck",
        image: "/images/prokitchen/12-bakery--deck-oven-gas-electric.jpeg",
      },
      {
        name: "Bread Slicer Machine",
        detail: "Uniform slicing at volume",
        image: "/images/prokitchen/12-bakery--bread-slicer-machine.jpeg",
      },
      {
        name: "Spiral Mixer Machine",
        detail: "Heavy dough work",
        image: "/images/prokitchen/12-bakery--spiral-mixer-machine.jpeg",
      },
      {
        name: "Planetary Mixer Machine",
        detail: "Cakes, creams and batters",
        image: "/images/prokitchen/12-bakery--planetary-mixer-machine.jpeg",
      },
      {
        name: "Dough Sheeter Machine",
        detail: "Laminating and sheeting",
        image: "/images/prokitchen/12-bakery--dough-sheeter-machine.jpeg",
      },
      {
        name: "Pastry Chiller, Air Ventilated",
        detail: "Plain glass / curved glass; 12 mm thick glass, cooling fans, uniform air circulation",
        image: "/images/prokitchen/12-bakery--pastry-chiller-air-ventilated.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: cooling tray rack, proofer, table top display counter (hot and cold), neutral and hot display counter (plain / curved glass), and cake tower (air ventilated).",
  },
  {
    number: "13",
    id: "fast-food",
    shortLabel: "13 · Fast food",
    title: "13 · Fast food",
    intro:
      "Fast food like pizza, burgers, french fries and sandwiches is very popular with the current generation. This range makes fast food easier to make, at counter scale.",
    items: [
      {
        name: "Pizza Oven",
        detail: "Regular 18 x 12 in, 2.4 kW; Large 18 x 18 in, 3.0 kW; Extra Large 26 x 15 in, 3.6 kW; 2 shelves",
        image: "/images/prokitchen/13-fast-food--pizza-oven.jpeg",
      },
      {
        name: "Stone Based Pizza Oven",
        detail: "18 x 18 in, 3 kW; 26 x 18 in, 4.5 kW; 26 x 26 in, 6 kW",
        image: "/images/prokitchen/13-fast-food--stone-based-pizza-oven.jpeg",
      },
      {
        name: "Deep Fryer",
        detail: "5, 8 and 18 liters; 5 + 5 and 8 + 8 liters; electric / gas; single / double",
        image: "/images/prokitchen/13-fast-food--deep-fryer.jpeg",
      },
      {
        name: "Standing Deep Fryer",
        detail: "Electric / gas operated",
        image: "/images/prokitchen/13-fast-food--standing-deep-fryer.jpeg",
      },
      {
        name: "Sandwich Griller",
        detail: "Pressed sandwiches at speed",
        image: "/images/prokitchen/13-fast-food--sandwich-griller.jpeg",
      },
      {
        name: "Salamander",
        detail: "Finishing and gratinating",
        image: "/images/prokitchen/13-fast-food--salamander.jpeg",
      },
    ],
  },
  {
    number: "14",
    id: "catering-specialty",
    shortLabel: "14 · Catering & specialty",
    title: "14 · Catering, counters and specialty equipment",
    intro:
      "Catering equipment takes food service on site - to hotels, institutions, parks and event venues. Customized counters cover every format, from fast-food and sandwich counters to snack and multi-purpose counters, and specialist imported equipment completes the line where a standard model will not do.",
    items: [
      {
        name: "Single Burner Stove",
        detail: "15 x 15 in",
        image: "/images/prokitchen/14-catering-specialty--single-burner-stove.jpeg",
      },
      {
        name: "Two Burner Stove",
        detail: "36 x 15 x 6 in",
        image: "/images/prokitchen/14-catering-specialty--two-burner-stove.jpeg",
      },
      {
        name: "Single Burner Stock Pot Stove",
        detail: "15 x 18 x 8 in",
        image: "/images/prokitchen/14-catering-specialty--single-burner-stock-pot-stove.jpeg",
      },
      {
        name: "Vegetable Cutting Machine",
        detail: "High-volume slicing, dicing and shredding",
        image: "/images/prokitchen/14-catering-specialty--vegetable-cutting-machine.jpeg",
      },
      {
        name: "Salamander",
        detail: "Finishing, grilling and gratinating",
        image: "/images/prokitchen/14-catering-specialty--salamander.jpeg",
      },
      {
        name: "Combi Oven",
        detail: "Steam, convection and combination cooking in one unit",
        image: "/images/prokitchen/14-catering-specialty--combi-oven.jpeg",
      },
    ],
    alsoAvailable:
      "Also available: single burner stock stove (top type) 12 x 12 x 8 in and 15 x 15 x 9 in, chapati puffer, dosa plate, conveyor toaster, automatic deep fryer, commercial microwave, waffle maker, pop-up toaster, coffee machines, bar blender, slow juicer, meat mincer, bone saw and meat slicer.",
  },
]

export const prokitchenLayoutSection = {
  id: "layout-ordering",
  shortLabel: "15 · Layout & ordering",
  title: "15 · Layout, design and how to order",
  intro:
    "Creating a successful commercial kitchen design blends solid design principles and individual kitchen components in an effective manner, in terms of both operations and costing. Layouts are planned in accordance with the latest food making and service concepts - cooking and bulk cooking areas, commissary, bakery and confectionery, finishing kitchens, live kitchens, cold kitchens and service bars - with cold storage, dishwashing and service movement requirements determined up front.",
  stepsHeading: "The five layout steps",
  steps: [
    "Identifying the client's need",
    "Conceptualizing the kitchen layout",
    "Finalization of the optimum layout",
    "Considering the utility layout",
    "Procuring the equipment",
  ],
  checklistHeading: "How to specify",
  checklist: [
    "Confirm fuel type (gas / charcoal / electric) and voltage configuration for your site.",
    "Confirm the certification and listing requirements for each model with your local authority having jurisdiction before ordering.",
    "Ask about customized sizes - most lines can be made to your measurements.",
    "Prices are quoted on request - no list prices are published.",
  ],
  footnote:
    "Photographs show the equipment as supplied; finishes and fittings can vary with configuration. Confirm final configuration, fuel and electrical requirements, and certification / listing status for each model before ordering.",
  cta: {
    heading: "Planning a new kitchen or a refit?",
    body: "Send us your menu, daily covers and floor plan, and we will come back with a layout and a quotation.",
    buttonLabel: "Request a ProKitchen quote",
  },
}
