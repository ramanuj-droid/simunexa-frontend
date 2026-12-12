
// ================= TYPES =================

export type ElectronicsToolCategory =
  | "Analog Electronics"
  | "Circuit Analysis"
  | "Digital Electronics"
  | "Communication Systems";

export type ElectronicsToolDifficulty =
  | "Beginner"
  | "Intermediate"
  | "Advanced";

export interface ElectronicsTool {
  id: string;
  name: string;
  description: string;
  category: ElectronicsToolCategory;
  difficulty: ElectronicsToolDifficulty;
  icon: string;
  route: string;
  keywords: string[];
}

export interface ElectronicsToolCategoryInfo {
  id: ElectronicsToolCategory | "All Tools";
  name: string;
  description: string;
  icon: string;
  toolCount: number;
}

// ================= TOOL CATEGORIES =================

export const electronicsToolCategories: ElectronicsToolCategoryInfo[] = [
  {
    id: "All Tools",
    name: "All Tools",
    description: "Explore all electronics and communication engineering tools.",
    icon: "grid-2x2",
    toolCount: 14,
  },
  {
    id: "Analog Electronics",
    name: "Analog Electronics",
    description:
      "Explore resistor networks, diodes, transistors, and operational amplifier circuits.",
    icon: "audio-waveform",
    toolCount: 6,
  },
  {
    id: "Circuit Analysis",
    name: "Circuit Analysis",
    description:
      "Analyze RC circuits, LC resonance, and electronic signal parameters.",
    icon: "circuit-board",
    toolCount: 3,
  },
  {
    id: "Digital Electronics",
    name: "Digital Electronics",
    description:
      "Explore binary conversion and digital logic truth tables.",
    icon: "binary",
    toolCount: 2,
  },
  {
    id: "Communication Systems",
    name: "Communication Systems",
    description:
      "Calculate frequency, wavelength, bandwidth, decibels, and sampling parameters.",
    icon: "radio-tower",
    toolCount: 3,
  },
];

// ================= ALL ELECTRONICS TOOLS =================

export const electronicsTools: ElectronicsTool[] = [
  // ANALOG ELECTRONICS (6)

  {
    id: "resistor-color-code-calculator",
    name: "Resistor Color Code Calculator",
    description: "Decode resistor values using color bands.",
    category: "Analog Electronics",
    difficulty: "Beginner",
    icon: "palette",
    route: "/user/explore/electronics/tools/resistor-color-code-calculator",
    keywords: [
      "resistor",
      "color code",
      "resistance",
      "tolerance",
      "4 band",
      "5 band",
      "6 band",
    ],
  },
  {
    id: "op-amp-calculator",
    name: "Op-Amp Calculator",
    description: "Calculate gain for operational amplifier circuits.",
    category: "Analog Electronics",
    difficulty: "Intermediate",
    icon: "activity",
    route: "/user/explore/electronics/tools/op-amp-calculator",
    keywords: [
      "op amp",
      "operational amplifier",
      "inverting amplifier",
      "non inverting amplifier",
      "gain",
      "output voltage",
    ],
  },
  {
    id: "lc-resonance-calculator",
    name: "LC Resonance Calculator",
    description: "Find resonant frequency in LC circuits.",
    category: "Analog Electronics",
    difficulty: "Intermediate",
    icon: "waves",
    route: "/user/explore/electronics/tools/lc-resonance-calculator",
    keywords: [
      "lc circuit",
      "resonance",
      "resonant frequency",
      "inductance",
      "capacitance",
      "tank circuit",
    ],
  },
  {
    id: "zener-diode-regulator-calculator",
    name: "Zener Diode Regulator Calculator",
    description:
      "Analyze Zener diode voltage regulation, current, and power dissipation.",
    category: "Analog Electronics",
    difficulty: "Intermediate",
    icon: "activity",
    route:
      "/user/explore/electronics/tools/zener-diode-regulator-calculator",
    keywords: [
      "zener diode",
      "voltage regulator",
      "zener current",
      "zener voltage",
      "series resistor",
      "power dissipation",
      "reverse breakdown",
    ],
  },
  {
    id: "transistor-biasing-calculator",
    name: "Transistor Biasing Calculator",
    description:
      "Calculate BJT currents, voltages, Q-point, and operating region for different bias configurations.",
    category: "Analog Electronics",
    difficulty: "Intermediate",
    icon: "activity",
    route:
      "/user/explore/electronics/tools/transistor-biasing-calculator",
    keywords: [
      "transistor biasing",
      "bjt",
      "fixed bias",
      "collector feedback",
      "voltage divider bias",
      "base current",
      "collector current",
      "emitter current",
      "q point",
      "operating point",
      "cutoff",
      "active region",
      "saturation",
    ],
  },
  {
    id: "bjt-operating-point-calculator",
    name: "BJT Operating Point Calculator",
    description:
      "Analyze BJT collector current, emitter current, power dissipation and operating region.",
    category: "Analog Electronics",
    difficulty: "Intermediate",
    icon: "activity",
    route:
      "/user/explore/electronics/tools/bjt-operating-point-calculator",
    keywords: [
      "bjt",
      "npn",
      "pnp",
      "transistor",
      "current gain",
      "collector current",
      "emitter current",
      "q point",
      "operating point",
      "power dissipation",
    ],
  },

  // CIRCUIT ANALYSIS (3)

  {
    id: "rc-time-constant-calculator",
    name: "RC Time Constant Calculator",
    description: "Calculate time constants for RC circuits.",
    category: "Circuit Analysis",
    difficulty: "Beginner",
    icon: "timer",
    route: "/user/explore/electronics/tools/rc-time-constant-calculator",
    keywords: [
      "rc circuit",
      "time constant",
      "resistance",
      "capacitance",
      "capacitor",
      "charging",
      "discharging",
    ],
  },
  {
    id: "frequency-calculator",
    name: "Frequency Calculator",
    description: "Calculate frequency, period, and cycle time.",
    category: "Circuit Analysis",
    difficulty: "Beginner",
    icon: "radio",
    route: "/user/explore/electronics/tools/frequency-calculator",
    keywords: [
      "frequency",
      "period",
      "cycle time",
      "hertz",
      "khz",
      "mhz",
    ],
  },
  {
    id: "wavelength-calculator",
    name: "Wavelength Calculator",
    description: "Calculate wavelength using frequency and velocity.",
    category: "Circuit Analysis",
    difficulty: "Beginner",
    icon: "signal",
    route: "/user/explore/electronics/tools/wavelength-calculator",
    keywords: [
      "wavelength",
      "frequency",
      "wave velocity",
      "electromagnetic waves",
      "signal propagation",
    ],
  },

  // DIGITAL ELECTRONICS (2)

  {
    id: "logic-gate-truth-table",
    name: "Logic Gate Truth Table",
    description: "Generate truth tables for digital logic gates.",
    category: "Digital Electronics",
    difficulty: "Beginner",
    icon: "binary",
    route: "/user/explore/electronics/tools/logic-gate-truth-table",
    keywords: [
      "logic gate",
      "truth table",
      "and",
      "or",
      "not",
      "nand",
      "nor",
      "xor",
      "xnor",
      "digital logic",
    ],
  },
  {
    id: "binary-converter",
    name: "Binary Converter",
    description: "Convert binary, decimal, hexadecimal, and octal.",
    category: "Digital Electronics",
    difficulty: "Beginner",
    icon: "repeat",
    route: "/user/explore/electronics/tools/binary-converter",
    keywords: [
      "binary",
      "decimal",
      "hexadecimal",
      "octal",
      "number system",
      "base conversion",
    ],
  },

  // COMMUNICATION SYSTEMS (3)

  {
    id: "decibel-calculator",
    name: "Decibel Calculator",
    description: "Convert and calculate signal levels in decibels.",
    category: "Communication Systems",
    difficulty: "Intermediate",
    icon: "volume-2",
    route: "/user/explore/electronics/tools/decibel-calculator",
    keywords: [
      "decibel",
      "db",
      "dbm",
      "dbw",
      "gain",
      "attenuation",
      "power ratio",
      "voltage ratio",
    ],
  },
  {
    id: "bandwidth-calculator",
    name: "Bandwidth Calculator",
    description: "Calculate bandwidth and signal data rates.",
    category: "Communication Systems",
    difficulty: "Intermediate",
    icon: "gauge",
    route: "/user/explore/electronics/tools/bandwidth-calculator",
    keywords: [
      "bandwidth",
      "data rate",
      "bit rate",
      "channel capacity",
      "frequency range",
      "communication channel",
    ],
  },
  {
    id: "signal-sampling-calculator",
    name: "Signal Sampling Calculator",
    description: "Explore sampling frequency and Nyquist rate.",
    category: "Communication Systems",
    difficulty: "Intermediate",
    icon: "circuit-board",
    route: "/user/explore/electronics/tools/signal-sampling-calculator",
    keywords: [
      "sampling",
      "sampling frequency",
      "sampling rate",
      "sampling period",
      "nyquist rate",
      "nyquist theorem",
      "aliasing",
    ],
  },
];

// ================= HELPER FUNCTIONS =================

export const getElectronicsToolsByCategory = (
  category: ElectronicsToolCategory | "All Tools"
): ElectronicsTool[] => {
  if (category === "All Tools") {
    return electronicsTools;
  }

  return electronicsTools.filter(
    (tool) => tool.category === category
  );
};

export const searchElectronicsTools = (
  query: string
): ElectronicsTool[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return electronicsTools;
  }

  return electronicsTools.filter((tool) => {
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
