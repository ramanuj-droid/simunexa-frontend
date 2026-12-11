
// ================= TYPES =================

export type ElectricalToolCategory =
  | "Circuit Analysis"
  | "Electrical Machines"
  | "Power Systems"
  | "Electrical Utilities";

export type ElectricalToolDifficulty =
  | "Beginner"
  | "Intermediate"
  | "Advanced";

export interface ElectricalTool {
  id: string;
  name: string;
  description: string;
  category: ElectricalToolCategory;
  difficulty: ElectricalToolDifficulty;
  icon: string;
  route: string;
  keywords: string[];
}

export interface ElectricalToolCategoryInfo {
  id: ElectricalToolCategory | "All Tools";
  name: string;
  description: string;
  icon: string;
  toolCount: number;
}

// ================= TOOL CATEGORIES =================

export const electricalToolCategories: ElectricalToolCategoryInfo[] = [
  {
    id: "All Tools",
    name: "All Tools",
    description: "Explore all electrical engineering tools and calculators.",
    icon: "grid-2x2",
    toolCount: 12,
  },
  {
    id: "Circuit Analysis",
    name: "Circuit Analysis",
    description:
      "Analyze electrical circuits, voltage, current, resistance, and network theorems.",
    icon: "circuit-board",
    toolCount: 4,
  },
  {
    id: "Electrical Machines",
    name: "Electrical Machines",
    description:
      "Explore transformers, motors, generators, and electrical machine performance.",
    icon: "activity",
    toolCount: 3,
  },
  {
    id: "Power Systems",
    name: "Power Systems",
    description:
      "Calculate power, energy, power factor, and electrical system parameters.",
    icon: "power",
    toolCount: 3,
  },
  {
    id: "Electrical Utilities",
    name: "Electrical Utilities",
    description:
      "Convert electrical units and calculate common electrical engineering quantities.",
    icon: "zap",
    toolCount: 2,
  },
];

// ================= ALL ELECTRICAL TOOLS =================

export const electricalTools: ElectricalTool[] = [
  // CIRCUIT ANALYSIS (4)

  {
    id: "ohms-law-calculator",
    name: "Ohm's Law Calculator",
    description:
      "Calculate voltage, current, resistance, and power using fundamental electrical relationships.",
    category: "Circuit Analysis",
    difficulty: "Beginner",
    icon: "zap",
    route: "/user/explore/electrical/tools/ohms-law-calculator",
    keywords: [
      "ohms law",
      "voltage",
      "current",
      "resistance",
      "power",
      "electrical calculation",
      "v=ir",
    ],
  },
  {
    id: "series-parallel-circuit-calculator",
    name: "Series & Parallel Circuit Calculator",
    description:
      "Calculate equivalent resistance, voltage distribution, and current distribution in series and parallel circuits.",
    category: "Circuit Analysis",
    difficulty: "Beginner",
    icon: "circuit-board",
    route:
      "/user/explore/electrical/tools/series-parallel-circuit-calculator",
    keywords: [
      "series circuit",
      "parallel circuit",
      "equivalent resistance",
      "resistor network",
      "voltage divider",
      "current divider",
      "circuit analysis",
    ],
  },
  {
    id: "kirchhoff-law-solver",
    name: "Kirchhoff's Law Solver",
    description:
      "Solve electrical network equations using Kirchhoff's Current Law and Voltage Law.",
    category: "Circuit Analysis",
    difficulty: "Intermediate",
    icon: "activity",
    route: "/user/explore/electrical/tools/kirchhoff-law-solver",
    keywords: [
      "kirchhoff law",
      "kcl",
      "kvl",
      "current law",
      "voltage law",
      "mesh analysis",
      "nodal analysis",
      "network equations",
    ],
  },
  {
    id: "rc-rl-circuit-calculator",
    name: "RC & RL Circuit Calculator",
    description:
      "Calculate time constants, charging and discharging behavior, and transient response in RC and RL circuits.",
    category: "Circuit Analysis",
    difficulty: "Advanced",
    icon: "waves",
    route: "/user/explore/electrical/tools/rc-rl-circuit-calculator",
    keywords: [
      "rc circuit",
      "rl circuit",
      "time constant",
      "transient response",
      "capacitor",
      "inductor",
      "charging",
      "discharging",
    ],
  },

  // ELECTRICAL MACHINES (3)

  {
    id: "transformer-calculator",
    name: "Transformer Calculator",
    description:
      "Calculate transformer turns ratio, primary and secondary voltage, current, and ideal power relationships.",
    category: "Electrical Machines",
    difficulty: "Intermediate",
    icon: "arrow-left-right",
    route: "/user/explore/electrical/tools/transformer-calculator",
    keywords: [
      "transformer",
      "turns ratio",
      "primary voltage",
      "secondary voltage",
      "step up",
      "step down",
      "transformer current",
      "electrical machines",
    ],
  },
  {
    id: "electric-motor-calculator",
    name: "Electric Motor Calculator",
    description:
      "Calculate motor speed, torque, mechanical output power, and efficiency using electrical and mechanical parameters.",
    category: "Electrical Machines",
    difficulty: "Intermediate",
    icon: "activity",
    route: "/user/explore/electrical/tools/electric-motor-calculator",
    keywords: [
      "electric motor",
      "motor speed",
      "torque",
      "rpm",
      "output power",
      "motor efficiency",
      "induction motor",
      "electrical motor",
    ],
  },
  {
    id: "three-phase-calculator",
    name: "Three Phase Calculator",
    description:
      "Calculate three-phase voltage, current, active power, reactive power, and apparent power.",
    category: "Electrical Machines",
    difficulty: "Advanced",
    icon: "zap",
    route: "/user/explore/electrical/tools/three-phase-calculator",
    keywords: [
      "three phase",
      "3 phase",
      "star connection",
      "delta connection",
      "line voltage",
      "phase voltage",
      "line current",
      "phase current",
    ],
  },

  // POWER SYSTEMS (3)

  {
    id: "power-factor-calculator",
    name: "Power Factor Calculator",
    description:
      "Calculate power factor, real power, reactive power, apparent power, and phase angle.",
    category: "Power Systems",
    difficulty: "Intermediate",
    icon: "gauge",
    route: "/user/explore/electrical/tools/power-factor-calculator",
    keywords: [
      "power factor",
      "cos phi",
      "active power",
      "reactive power",
      "apparent power",
      "phase angle",
      "power triangle",
    ],
  },
  {
    id: "electrical-energy-calculator",
    name: "Electrical Energy Calculator",
    description:
      "Calculate electrical energy consumption, operating cost, power usage, and electricity units.",
    category: "Power Systems",
    difficulty: "Beginner",
    icon: "battery-charging",
    route: "/user/explore/electrical/tools/electrical-energy-calculator",
    keywords: [
      "electrical energy",
      "energy consumption",
      "electricity bill",
      "kwh",
      "units",
      "power consumption",
      "operating cost",
    ],
  },
  {
    id: "voltage-drop-calculator",
    name: "Voltage Drop Calculator",
    description:
      "Estimate voltage drop in electrical conductors using current, cable length, resistance, and conductor properties.",
    category: "Power Systems",
    difficulty: "Intermediate",
    icon: "cable",
    route: "/user/explore/electrical/tools/voltage-drop-calculator",
    keywords: [
      "voltage drop",
      "cable sizing",
      "conductor resistance",
      "cable length",
      "copper",
      "aluminium",
      "wire resistance",
      "power distribution",
    ],
  },

  // ELECTRICAL UTILITIES (2)

  {
    id: "electrical-unit-converter",
    name: "Electrical Unit Converter",
    description:
      "Convert electrical units including voltage, current, resistance, capacitance, inductance, power, and energy.",
    category: "Electrical Utilities",
    difficulty: "Beginner",
    icon: "repeat",
    route: "/user/explore/electrical/tools/electrical-unit-converter",
    keywords: [
      "electrical unit converter",
      "voltage conversion",
      "current conversion",
      "resistance conversion",
      "capacitance",
      "inductance",
      "power units",
      "energy units",
    ],
  },
  {
    id: "resistor-color-code-calculator",
    name: "Resistor Color Code Calculator",
    description:
      "Decode resistor color bands to determine resistance, tolerance, and resistor values.",
    category: "Electrical Utilities",
    difficulty: "Beginner",
    icon: "radio",
    route: "/user/explore/electrical/tools/resistor-color-code-calculator",
    keywords: [
      "resistor color code",
      "resistance",
      "resistor bands",
      "tolerance",
      "4 band resistor",
      "5 band resistor",
      "6 band resistor",
      "electronics",
    ],
  },
];

// ================= HELPER FUNCTIONS =================

export const getElectricalToolsByCategory = (
  category: ElectricalToolCategory | "All Tools"
): ElectricalTool[] => {
  if (category === "All Tools") {
    return electricalTools;
  }

  return electricalTools.filter(
    (tool) => tool.category === category
  );
};

export const searchElectricalTools = (
  query: string
): ElectricalTool[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return electricalTools;
  }

  return electricalTools.filter((tool) => {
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
