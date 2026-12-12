
export type CivilToolCategory =
  | "Structural Engineering"
  | "Geotechnical Engineering"
  | "Surveying"
  | "Transportation Engineering"
  | "Water Resources Engineering"
  | "Construction & Materials";

export type CivilToolDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface CivilTool {
  id: string;
  name: string;
  description: string;
  category: CivilToolCategory;
  difficulty: CivilToolDifficulty;
  icon: string;
  route: string;
  keywords: string[];
}

export interface CivilToolCategoryInfo {
  id: CivilToolCategory | "All Tools";
  name: string;
  description: string;
  icon: string;
  toolCount: number;
}

// ================= TOOL CATEGORIES =================

export const civilToolCategories: CivilToolCategoryInfo[] = [
  {
    id: "All Tools",
    name: "All Tools",
    description: "Explore every available Civil Engineering computational tool.",
    icon: "grid-2x2",
    toolCount: 24,
  },
  {
    id: "Structural Engineering",
    name: "Structural Engineering",
    description: "Structural analysis, loads, beams, and reinforced concrete calculations.",
    icon: "building-2",
    toolCount: 5,
  },
  {
    id: "Geotechnical Engineering",
    name: "Geotechnical Engineering",
    description: "Soil mechanics, bearing capacity, and foundation calculations.",
    icon: "mountain",
    toolCount: 4,
  },
  {
    id: "Surveying",
    name: "Surveying",
    description: "Land measurement, leveling, coordinates, and surveying calculations.",
    icon: "compass",
    toolCount: 4,
  },
  {
    id: "Transportation Engineering",
    name: "Transportation Engineering",
    description: "Road geometry, traffic flow, and highway engineering calculations.",
    icon: "route",
    toolCount: 3,
  },
  {
    id: "Water Resources Engineering",
    name: "Water Resources Engineering",
    description: "Fluid flow, open channels, pipes, and hydrology calculations.",
    icon: "droplets",
    toolCount: 4,
  },
  {
    id: "Construction & Materials",
    name: "Construction & Materials",
    description: "Concrete, construction quantities, and material estimation.",
    icon: "hard-hat",
    toolCount: 4,
  },
];

// ================= ALL CIVIL TOOLS =================

export const civilTools: CivilTool[] = [
  // STRUCTURAL ENGINEERING (5)

  {
    id: "beam-load-calculator",
    name: "Beam Load Calculator",
    description:
      "Calculate support reactions, shear forces, and bending moments for common beam loading conditions.",
    category: "Structural Engineering",
    difficulty: "Intermediate",
    icon: "ruler",
    route: "/user/explore/civil/tools/beam-load-calculator",
    keywords: [
      "beam",
      "point load",
      "uniformly distributed load",
      "udl",
      "support reactions",
      "shear force",
      "bending moment",
    ],
  },
  {
    id: "column-load-calculator",
    name: "Column Load Calculator",
    description:
      "Estimate axial stress and load capacity for basic column configurations.",
    category: "Structural Engineering",
    difficulty: "Intermediate",
    icon: "building-2",
    route: "/user/explore/civil/tools/column-load-calculator",
    keywords: [
      "column",
      "axial load",
      "compressive stress",
      "column capacity",
      "structural load",
    ],
  },
  {
    id: "moment-of-inertia-calculator",
    name: "Moment of Inertia Calculator",
    description:
      "Calculate the second moment of area for common geometric cross-sections.",
    category: "Structural Engineering",
    difficulty: "Beginner",
    icon: "calculator",
    route: "/user/explore/civil/tools/moment-of-inertia-calculator",
    keywords: [
      "moment of inertia",
      "second moment of area",
      "rectangle",
      "circle",
      "triangle",
      "section properties",
    ],
  },
  {
    id: "stress-strain-calculator",
    name: "Stress & Strain Calculator",
    description:
      "Calculate normal stress, strain, and elastic deformation using material properties.",
    category: "Structural Engineering",
    difficulty: "Beginner",
    icon: "activity",
    route: "/user/explore/civil/tools/stress-strain-calculator",
    keywords: [
      "stress",
      "strain",
      "young modulus",
      "elasticity",
      "deformation",
      "hookes law",
    ],
  },
  {
    id: "reinforcement-calculator",
    name: "Reinforcement Calculator",
    description:
      "Estimate reinforcement steel quantity, bar weight, and spacing for basic concrete elements.",
    category: "Structural Engineering",
    difficulty: "Intermediate",
    icon: "layers",
    route: "/user/explore/civil/tools/reinforcement-calculator",
    keywords: [
      "reinforcement",
      "rebar",
      "steel quantity",
      "bar weight",
      "spacing",
      "concrete",
    ],
  },

  // GEOTECHNICAL ENGINEERING (4)

  {
    id: "soil-bearing-capacity",
    name: "Soil Bearing Capacity Calculator",
    description:
      "Estimate ultimate and allowable soil bearing capacity using standard soil parameters.",
    category: "Geotechnical Engineering",
    difficulty: "Advanced",
    icon: "mountain",
    route: "/user/explore/civil/tools/soil-bearing-capacity",
    keywords: [
      "soil",
      "bearing capacity",
      "foundation",
      "ultimate bearing capacity",
      "allowable bearing pressure",
    ],
  },
  {
    id: "soil-classification",
    name: "Soil Classification Calculator",
    description:
      "Classify soil using grain-size distribution and Atterberg limits.",
    category: "Geotechnical Engineering",
    difficulty: "Intermediate",
    icon: "layers",
    route: "/user/explore/civil/tools/soil-classification",
    keywords: [
      "soil classification",
      "atterberg limits",
      "liquid limit",
      "plastic limit",
      "grain size",
      "uscs",
    ],
  },
  {
    id: "void-ratio-calculator",
    name: "Void Ratio & Porosity Calculator",
    description:
      "Calculate void ratio, porosity, degree of saturation, and related soil phase relationships.",
    category: "Geotechnical Engineering",
    difficulty: "Beginner",
    icon: "calculator",
    route: "/user/explore/civil/tools/void-ratio-calculator",
    keywords: [
      "void ratio",
      "porosity",
      "soil mechanics",
      "degree of saturation",
      "water content",
      "phase relationship",
    ],
  },
  {
    id: "consolidation-calculator",
    name: "Soil Consolidation Calculator",
    description:
      "Estimate primary consolidation settlement using soil compressibility parameters.",
    category: "Geotechnical Engineering",
    difficulty: "Advanced",
    icon: "activity",
    route: "/user/explore/civil/tools/consolidation-calculator",
    keywords: [
      "consolidation",
      "settlement",
      "compression index",
      "coefficient of consolidation",
      "soil settlement",
    ],
  },

  // SURVEYING (4)

  {
    id: "leveling-calculator",
    name: "Leveling Calculator",
    description:
      "Calculate reduced levels using the height of instrument and rise-and-fall methods.",
    category: "Surveying",
    difficulty: "Beginner",
    icon: "ruler",
    route: "/user/explore/civil/tools/leveling-calculator",
    keywords: [
      "leveling",
      "reduced level",
      "height of instrument",
      "rise and fall",
      "benchmark",
      "surveying",
    ],
  },
  {
    id: "traverse-calculator",
    name: "Traverse Calculator",
    description:
      "Calculate traverse latitudes, departures, and coordinate positions from survey measurements.",
    category: "Surveying",
    difficulty: "Advanced",
    icon: "compass",
    route: "/user/explore/civil/tools/traverse-calculator",
    keywords: [
      "traverse",
      "latitude",
      "departure",
      "coordinates",
      "bearing",
      "survey adjustment",
    ],
  },
  {
    id: "bearing-distance-calculator",
    name: "Bearing & Distance Calculator",
    description:
      "Determine distance, bearing, and direction between two coordinate points.",
    category: "Surveying",
    difficulty: "Beginner",
    icon: "map",
    route: "/user/explore/civil/tools/bearing-distance-calculator",
    keywords: [
      "bearing",
      "distance",
      "coordinates",
      "azimuth",
      "surveying",
      "direction",
    ],
  },
  {
    id: "area-calculator",
    name: "Land Area Calculator",
    description:
      "Calculate land area using common geometric shapes and coordinate-based methods.",
    category: "Surveying",
    difficulty: "Beginner",
    icon: "grid-3x3",
    route: "/user/explore/civil/tools/area-calculator",
    keywords: [
      "land area",
      "area",
      "plot measurement",
      "survey",
      "polygon",
      "coordinates",
    ],
  },

  // TRANSPORTATION ENGINEERING (3)

  {
    id: "road-gradient-calculator",
    name: "Road Gradient Calculator",
    description:
      "Calculate road gradient, slope percentage, and elevation difference.",
    category: "Transportation Engineering",
    difficulty: "Beginner",
    icon: "route",
    route: "/user/explore/civil/tools/road-gradient-calculator",
    keywords: [
      "road gradient",
      "slope",
      "highway",
      "elevation",
      "vertical alignment",
    ],
  },
  {
    id: "stopping-sight-distance",
    name: "Stopping Sight Distance Calculator",
    description:
      "Calculate stopping sight distance using vehicle speed, reaction time, and road gradient.",
    category: "Transportation Engineering",
    difficulty: "Intermediate",
    icon: "calculator",
    route: "/user/explore/civil/tools/stopping-sight-distance",
    keywords: [
      "stopping sight distance",
      "ssd",
      "reaction time",
      "braking distance",
      "highway engineering",
    ],
  },
  {
    id: "traffic-flow-calculator",
    name: "Traffic Flow Calculator",
    description:
      "Calculate traffic flow, density, and average speed using fundamental traffic relationships.",
    category: "Transportation Engineering",
    difficulty: "Intermediate",
    icon: "chart-no-axes-combined",
    route: "/user/explore/civil/tools/traffic-flow-calculator",
    keywords: [
      "traffic flow",
      "traffic density",
      "speed",
      "vehicles per hour",
      "highway capacity",
    ],
  },

  // WATER RESOURCES ENGINEERING (4)

  {
    id: "pipe-flow-calculator",
    name: "Pipe Flow Calculator",
    description:
      "Calculate flow velocity, discharge, and pipe flow parameters.",
    category: "Water Resources Engineering",
    difficulty: "Intermediate",
    icon: "waves",
    route: "/user/explore/civil/tools/pipe-flow-calculator",
    keywords: [
      "pipe flow",
      "discharge",
      "velocity",
      "fluid mechanics",
      "flow rate",
    ],
  },
  {
    id: "bernoulli-calculator",
    name: "Bernoulli Equation Calculator",
    description:
      "Solve basic Bernoulli equation problems involving pressure, velocity, and elevation head.",
    category: "Water Resources Engineering",
    difficulty: "Intermediate",
    icon: "droplets",
    route: "/user/explore/civil/tools/bernoulli-calculator",
    keywords: [
      "bernoulli",
      "pressure head",
      "velocity head",
      "elevation head",
      "fluid mechanics",
    ],
  },
  {
    id: "open-channel-flow",
    name: "Open Channel Flow Calculator",
    description:
      "Calculate flow characteristics in open channels using Manning's equation.",
    category: "Water Resources Engineering",
    difficulty: "Advanced",
    icon: "waves",
    route: "/user/explore/civil/tools/open-channel-flow",
    keywords: [
      "open channel",
      "manning equation",
      "hydraulics",
      "flow depth",
      "discharge",
    ],
  },
  {
    id: "runoff-calculator",
    name: "Runoff Calculator",
    description:
      "Estimate peak runoff using the Rational Method and rainfall intensity parameters.",
    category: "Water Resources Engineering",
    difficulty: "Intermediate",
    icon: "cloud-rain",
    route: "/user/explore/civil/tools/runoff-calculator",
    keywords: [
      "runoff",
      "rational method",
      "rainfall intensity",
      "catchment area",
      "hydrology",
    ],
  },

  // CONSTRUCTION & MATERIALS (4)

  {
    id: "concrete-mix-calculator",
    name: "Concrete Mix Calculator",
    description:
      "Estimate cement, sand, aggregate, and water quantities for a specified concrete volume and mix ratio.",
    category: "Construction & Materials",
    difficulty: "Beginner",
    icon: "calculator",
    route: "/user/explore/civil/tools/concrete-mix-calculator",
    keywords: [
      "concrete mix",
      "cement",
      "sand",
      "aggregate",
      "water",
      "mix ratio",
    ],
  },
  {
    id: "brick-calculator",
    name: "Brick Quantity Calculator",
    description:
      "Estimate the number of bricks and mortar requirements for a wall.",
    category: "Construction & Materials",
    difficulty: "Beginner",
    icon: "grid-3x3",
    route: "/user/explore/civil/tools/brick-calculator",
    keywords: [
      "brick",
      "brickwork",
      "masonry",
      "wall area",
      "mortar",
      "quantity estimation",
    ],
  },
  {
    id: "plaster-calculator",
    name: "Plaster Quantity Calculator",
    description:
      "Estimate cement and sand quantities required for plastering a surface.",
    category: "Construction & Materials",
    difficulty: "Beginner",
    icon: "construction",
    route: "/user/explore/civil/tools/plaster-calculator",
    keywords: [
      "plaster",
      "cement",
      "sand",
      "wall plaster",
      "thickness",
      "quantity estimation",
    ],
  },
  {
    id: "steel-weight-calculator",
    name: "Steel Weight Calculator",
    description:
      "Calculate the approximate weight of steel bars using diameter and length.",
    category: "Construction & Materials",
    difficulty: "Beginner",
    icon: "scale",
    route: "/user/explore/civil/tools/steel-weight-calculator",
    keywords: [
      "steel weight",
      "rebar",
      "reinforcement",
      "bar diameter",
      "steel quantity",
      "construction materials",
    ],
  },
];

// ================= HELPER FUNCTIONS =================

export const getCivilToolsByCategory = (
  category: CivilToolCategory | "All Tools"
): CivilTool[] => {
  if (category === "All Tools") {
    return civilTools;
  }

  return civilTools.filter((tool) => tool.category === category);
};

export const searchCivilTools = (query: string): CivilTool[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return civilTools;
  }

  return civilTools.filter((tool) => {
    const searchableText = [
      tool.name,
      tool.description,
      tool.category,
      tool.difficulty,
      ...tool.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
};
