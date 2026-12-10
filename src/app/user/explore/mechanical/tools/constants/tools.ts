
// ================= TYPES =================

export type MechanicalToolCategory =
  | "Engineering Mechanics"
  | "Thermal Engineering"
  | "Fluid Mechanics"
  | "Engineering Utilities";

export type MechanicalToolDifficulty =
  | "Beginner"
  | "Intermediate"
  | "Advanced";

export interface MechanicalTool {
  id: string;
  name: string;
  description: string;
  category: MechanicalToolCategory;
  difficulty: MechanicalToolDifficulty;
  icon: string;
  route: string;
  keywords: string[];
}

export interface MechanicalToolCategoryInfo {
  id: MechanicalToolCategory | "All Tools";
  name: string;
  description: string;
  icon: string;
  toolCount: number;
}

// ================= TOOL CATEGORIES =================

export const mechanicalToolCategories: MechanicalToolCategoryInfo[] = [
  {
    id: "All Tools",
    name: "All Tools",
    description: "Explore all mechanical engineering tools and calculators.",
    icon: "grid-2x2",
    toolCount: 12,
  },
  {
    id: "Engineering Mechanics",
    name: "Engineering Mechanics",
    description: "Analyze stress, strain, structural behavior, and machine design.",
    icon: "cog",
    toolCount: 4,
  },
  {
    id: "Thermal Engineering",
    name: "Thermal Engineering",
    description: "Explore thermodynamics, heat transfer, power, and efficiency.",
    icon: "thermometer",
    toolCount: 3,
  },
  {
    id: "Fluid Mechanics",
    name: "Fluid Mechanics",
    description: "Calculate fluid properties, pressure, flow, and fluid behavior.",
    icon: "waves",
    toolCount: 1,
  },
  {
    id: "Engineering Utilities",
    name: "Engineering Utilities",
    description: "Convert units, explore material properties, and perform engineering measurements.",
    icon: "ruler",
    toolCount: 4,
  },
];

// ================= ALL MECHANICAL TOOLS =================

export const mechanicalTools: MechanicalTool[] = [
  // ENGINEERING MECHANICS (4)

  {
    id: "stress-strain-calculator",
    name: "Stress & Strain Calculator",
    description:
      "Calculate normal stress, shear stress, strain, and elastic deformation using material and loading parameters.",
    category: "Engineering Mechanics",
    difficulty: "Beginner",
    icon: "sigma",
    route: "/user/explore/mechanical/tools/stress-strain-calculator",
    keywords: [
      "stress",
      "strain",
      "young modulus",
      "elasticity",
      "deformation",
      "shear stress",
      "normal stress",
    ],
  },
  {
    id: "beam-deflection-calculator",
    name: "Beam Deflection Calculator",
    description:
      "Calculate beam deflection and slope under different loading and support conditions.",
    category: "Engineering Mechanics",
    difficulty: "Advanced",
    icon: "move-vertical",
    route: "/user/explore/mechanical/tools/beam-deflection-calculator",
    keywords: [
      "beam",
      "deflection",
      "slope",
      "bending moment",
      "cantilever",
      "simply supported beam",
      "structural analysis",
    ],
  },
  {
    id: "gear-ratio-calculator",
    name: "Gear Ratio Calculator",
    description:
      "Calculate gear ratios, input and output speed, torque relationships, and gear train parameters.",
    category: "Engineering Mechanics",
    difficulty: "Intermediate",
    icon: "cog",
    route: "/user/explore/mechanical/tools/gear-ratio-calculator",
    keywords: [
      "gear",
      "gear ratio",
      "torque",
      "rpm",
      "gear train",
      "speed ratio",
      "mechanical transmission",
    ],
  },
  {
    id: "engineering-drawing-helper",
    name: "Engineering Drawing Helper",
    description:
      "Explore engineering drawing fundamentals, geometric construction, dimensions, and technical drawing references.",
    category: "Engineering Mechanics",
    difficulty: "Beginner",
    icon: "drafting-compass",
    route: "/user/explore/mechanical/tools/engineering-drawing-helper",
    keywords: [
      "engineering drawing",
      "technical drawing",
      "dimensioning",
      "projection",
      "geometry",
      "orthographic projection",
      "isometric drawing",
    ],
  },

  // THERMAL ENGINEERING (3)

  {
    id: "thermodynamics-calculator",
    name: "Thermodynamics Calculator",
    description:
      "Calculate thermodynamic properties, heat, work, pressure, temperature, and energy changes.",
    category: "Thermal Engineering",
    difficulty: "Intermediate",
    icon: "thermometer",
    route: "/user/explore/mechanical/tools/thermodynamics-calculator",
    keywords: [
      "thermodynamics",
      "heat",
      "work",
      "pressure",
      "temperature",
      "internal energy",
      "enthalpy",
      "entropy",
    ],
  },
  {
    id: "power-efficiency-calculator",
    name: "Power & Efficiency Calculator",
    description:
      "Calculate mechanical power, input and output power, efficiency, and energy losses.",
    category: "Thermal Engineering",
    difficulty: "Beginner",
    icon: "gauge",
    route: "/user/explore/mechanical/tools/power-efficiency-calculator",
    keywords: [
      "power",
      "efficiency",
      "input power",
      "output power",
      "energy loss",
      "mechanical power",
    ],
  },
  {
    id: "heat-transfer-calculator",
    name: "Heat Transfer Calculator",
    description:
      "Calculate heat transfer through conduction, convection, and radiation.",
    category: "Thermal Engineering",
    difficulty: "Intermediate",
    icon: "waves",
    route: "/user/explore/mechanical/tools/heat-transfer-calculator",
    keywords: [
      "heat transfer",
      "conduction",
      "convection",
      "radiation",
      "thermal conductivity",
      "heat flux",
    ],
  },

  // FLUID MECHANICS (1)

  {
    id: "fluid-mechanics-calculator",
    name: "Fluid Mechanics Calculator",
    description:
      "Calculate fluid pressure, density, velocity, flow rate, Reynolds number, and Bernoulli parameters.",
    category: "Fluid Mechanics",
    difficulty: "Intermediate",
    icon: "waves",
    route: "/user/explore/mechanical/tools/fluid-mechanics-calculator",
    keywords: [
      "fluid mechanics",
      "fluid pressure",
      "density",
      "velocity",
      "flow rate",
      "reynolds number",
      "bernoulli",
      "viscosity",
    ],
  },

  // ENGINEERING UTILITIES (4)

  {
    id: "unit-converter",
    name: "Unit Converter",
    description:
      "Convert engineering units for length, mass, force, pressure, energy, power, and temperature.",
    category: "Engineering Utilities",
    difficulty: "Beginner",
    icon: "repeat",
    route: "/user/explore/mechanical/tools/unit-converter",
    keywords: [
      "unit converter",
      "length",
      "mass",
      "force",
      "pressure",
      "energy",
      "power",
      "temperature",
      "conversion",
    ],
  },
  {
    id: "material-property-reference",
    name: "Material Property Reference",
    description:
      "Explore engineering material properties including density, Young's modulus, tensile strength, and thermal conductivity.",
    category: "Engineering Utilities",
    difficulty: "Beginner",
    icon: "layers",
    route: "/user/explore/mechanical/tools/material-property-reference",
    keywords: [
      "material properties",
      "steel",
      "aluminium",
      "copper",
      "density",
      "young modulus",
      "tensile strength",
      "thermal conductivity",
    ],
  },
  {
    id: "engineering-measurement",
    name: "Engineering Measurement",
    description:
      "Explore engineering measurement concepts, measurement instruments, precision, accuracy, and measurement errors.",
    category: "Engineering Utilities",
    difficulty: "Beginner",
    icon: "ruler",
    route: "/user/explore/mechanical/tools/engineering-measurement",
    keywords: [
      "measurement",
      "vernier caliper",
      "micrometer",
      "precision",
      "accuracy",
      "measurement error",
      "tolerance",
    ],
  },
  {
    id: "volume-mass-calculator",
    name: "Volume & Mass Calculator",
    description:
      "Calculate volume, mass, and density for common geometric shapes and engineering materials.",
    category: "Engineering Utilities",
    difficulty: "Beginner",
    icon: "box",
    route: "/user/explore/mechanical/tools/volume-mass-calculator",
    keywords: [
      "volume",
      "mass",
      "density",
      "cylinder",
      "sphere",
      "cube",
      "cuboid",
      "geometry",
    ],
  },
];

// ================= HELPER FUNCTIONS =================

export const getMechanicalToolsByCategory = (
  category: MechanicalToolCategory | "All Tools"
): MechanicalTool[] => {
  if (category === "All Tools") {
    return mechanicalTools;
  }

  return mechanicalTools.filter(
    (tool) => tool.category === category
  );
};

export const searchMechanicalTools = (
  query: string
): MechanicalTool[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return mechanicalTools;
  }

  return mechanicalTools.filter((tool) => {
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
