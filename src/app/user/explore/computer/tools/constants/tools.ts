
export type ToolCategory =
  | "Number Systems"
  | "Digital Logic"
  | "Algorithms"
  | "Operating Systems"
  | "Mathematics"
  | "Others";

export type ToolDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface CSETool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  difficulty: ToolDifficulty;
  icon: string;
  route: string;
  keywords: string[];
}

export interface ToolCategoryInfo {
  id: ToolCategory | "All Tools";
  name: string;
  description: string;
  icon: string;
  toolCount: number;
}

// ================= TOOL CATEGORIES =================

export const toolCategories: ToolCategoryInfo[] = [
  {
    id: "All Tools",
    name: "All Tools",
    description: "Explore every available CSE computational tool.",
    icon: "grid-2x2",
    toolCount: 24,
  },
  {
    id: "Number Systems",
    name: "Number Systems",
    description: "Number conversion and digital computation.",
    icon: "binary",
    toolCount: 5,
  },
  {
    id: "Digital Logic",
    name: "Digital Logic",
    description: "Boolean algebra and logic circuit design.",
    icon: "circuit-board",
    toolCount: 4,
  },
  {
    id: "Algorithms",
    name: "Algorithms",
    description: "Data structures and algorithm operations.",
    icon: "workflow",
    toolCount: 5,
  },
  {
    id: "Operating Systems",
    name: "Operating Systems",
    description: "Process scheduling and memory management.",
    icon: "cpu",
    toolCount: 4,
  },
  {
    id: "Mathematics",
    name: "Mathematics",
    description: "Mathematical and numerical computation.",
    icon: "calculator",
    toolCount: 4,
  },
  {
    id: "Others",
    name: "Others",
    description: "Additional programming and computer science utilities.",
    icon: "code",
    toolCount: 2,
  },
];

// ================= ALL CSE TOOLS =================

export const cseTools: CSETool[] = [
  // NUMBER SYSTEMS (5)

  {
    id: "number-system-converter",
    name: "Number System Converter",
    description:
      "Convert numbers between binary, decimal, octal, and hexadecimal systems.",
    category: "Number Systems",
    difficulty: "Beginner",
    icon: "binary",
    route: "/user/explore/computer/tools/number-system",
    keywords: ["binary", "decimal", "octal", "hexadecimal", "conversion"],
  },
  {
    id: "binary-arithmetic",
    name: "Binary Arithmetic Calculator",
    description:
      "Perform binary addition, subtraction, multiplication, and division.",
    category: "Number Systems",
    difficulty: "Beginner",
    icon: "calculator",
    route: "/user/explore/computer/tools/binary-arithmetic",
    keywords: ["binary", "addition", "subtraction", "multiplication", "division"],
  },
  {
    id: "complement-calculator",
    name: "1's & 2's Complement Calculator",
    description:
      "Calculate one's complement and two's complement of binary numbers.",
    category: "Number Systems",
    difficulty: "Beginner",
    icon: "repeat",
    route: "/user/explore/computer/tools/complement-calculator",
    keywords: ["ones complement", "twos complement", "binary", "negative numbers"],
  },
  {
    id: "ieee754-converter",
    name: "IEEE 754 Converter",
    description:
      "Explore floating-point representation using IEEE 754 standards.",
    category: "Number Systems",
    difficulty: "Advanced",
    icon: "binary",
    route: "/user/explore/computer/tools/ieee754-converter",
    keywords: ["ieee", "floating point", "32 bit", "64 bit", "mantissa"],
  },
  {
    id: "bitwise-calculator",
    name: "Bitwise Operations Calculator",
    description:
      "Perform AND, OR, XOR, NOT, left shift, and right shift operations.",
    category: "Number Systems",
    difficulty: "Intermediate",
    icon: "binary",
    route: "/user/explore/computer/tools/bitwise-calculator",
    keywords: ["bitwise", "and", "or", "xor", "shift", "not"],
  },

  // DIGITAL LOGIC (4)

  {
    id: "truth-table-generator",
    name: "Truth Table Generator",
    description:
      "Generate truth tables for Boolean expressions and logical operations.",
    category: "Digital Logic",
    difficulty: "Intermediate",
    icon: "table",
    route: "/user/explore/computer/tools/truth-table",
    keywords: ["truth table", "boolean", "logic gates", "logic expression"],
  },
  {
    id: "boolean-simplifier",
    name: "Boolean Expression Simplifier",
    description:
      "Simplify Boolean expressions using algebraic identities and rules.",
    category: "Digital Logic",
    difficulty: "Advanced",
    icon: "git-branch",
    route: "/user/explore/computer/tools/boolean-simplifier",
    keywords: ["boolean algebra", "simplification", "sop", "pos"],
  },
  {
    id: "kmap-solver",
    name: "K-Map Solver",
    description:
      "Minimize Boolean functions using Karnaugh maps.",
    category: "Digital Logic",
    difficulty: "Advanced",
    icon: "grid-3x3",
    route: "/user/explore/computer/tools/kmap-solver",
    keywords: ["kmap", "karnaugh map", "minterms", "maxterms", "minimization"],
  },
  {
    id: "logic-gate-simulator",
    name: "Logic Gate Simulator",
    description:
      "Explore AND, OR, NOT, NAND, NOR, XOR, and XNOR gate operations.",
    category: "Digital Logic",
    difficulty: "Intermediate",
    icon: "circuit-board",
    route: "/user/explore/computer/tools/logic-gate-simulator",
    keywords: ["logic gates", "digital circuits", "nand", "nor", "xor"],
  },

  // ALGORITHMS & DATA STRUCTURES (5)

  {
    id: "sorting-visualizer",
    name: "Sorting Algorithm Visualizer",
    description:
      "Visualize Bubble, Selection, Insertion, Merge, and Quick Sort.",
    category: "Algorithms",
    difficulty: "Intermediate",
    icon: "chart-no-axes-combined",
    route: "/user/explore/computer/tools/sorting-visualizer",
    keywords: ["sorting", "bubble sort", "merge sort", "quick sort", "insertion sort"],
  },
  {
    id: "searching-visualizer",
    name: "Searching Algorithm Visualizer",
    description:
      "Understand Linear Search and Binary Search through step-by-step visualization.",
    category: "Algorithms",
    difficulty: "Beginner",
    icon: "search",
    route: "/user/explore/computer/tools/searching-visualizer",
    keywords: ["linear search", "binary search", "searching"],
  },
  {
    id: "graph-algorithm",
    name: "Graph Algorithm Visualizer",
    description:
      "Explore BFS, DFS, Dijkstra's algorithm, and graph traversal.",
    category: "Algorithms",
    difficulty: "Advanced",
    icon: "network",
    route: "/user/explore/computer/tools/graph-algorithm",
    keywords: ["graph", "bfs", "dfs", "dijkstra", "traversal", "shortest path"],
  },
  {
    id: "stack-queue-simulator",
    name: "Stack & Queue Simulator",
    description:
      "Perform push, pop, enqueue, and dequeue operations visually.",
    category: "Algorithms",
    difficulty: "Beginner",
    icon: "layers",
    route: "/user/explore/computer/tools/stack-queue",
    keywords: ["stack", "queue", "push", "pop", "enqueue", "dequeue"],
  },
  {
    id: "linked-list-visualizer",
    name: "Linked List Visualizer",
    description:
      "Explore insertion, deletion, searching, and traversal in linked lists.",
    category: "Algorithms",
    difficulty: "Intermediate",
    icon: "list",
    route: "/user/explore/computer/tools/linked-list",
    keywords: ["linked list", "data structures", "insertion", "deletion"],
  },

  // OPERATING SYSTEMS (4)

  {
    id: "cpu-scheduling",
    name: "CPU Scheduling Simulator",
    description:
      "Simulate FCFS, SJF, Priority, and Round Robin scheduling algorithms.",
    category: "Operating Systems",
    difficulty: "Intermediate",
    icon: "cpu",
    route: "/user/explore/computer/tools/cpu-scheduling",
    keywords: ["cpu", "scheduling", "fcfs", "sjf", "round robin", "priority"],
  },
  {
    id: "page-replacement",
    name: "Page Replacement Simulator",
    description:
      "Compare FIFO, LRU, and Optimal page replacement algorithms.",
    category: "Operating Systems",
    difficulty: "Advanced",
    icon: "memory-stick",
    route: "/user/explore/computer/tools/page-replacement",
    keywords: ["memory", "paging", "fifo", "lru", "page faults"],
  },
  {
    id: "disk-scheduling",
    name: "Disk Scheduling Simulator",
    description:
      "Visualize FCFS, SSTF, SCAN, C-SCAN, and LOOK disk scheduling.",
    category: "Operating Systems",
    difficulty: "Advanced",
    icon: "hard-drive",
    route: "/user/explore/computer/tools/disk-scheduling",
    keywords: ["disk", "sstf", "scan", "c-scan", "look", "seek time"],
  },
  {
    id: "memory-allocation",
    name: "Memory Allocation Simulator",
    description:
      "Understand First Fit, Best Fit, and Worst Fit memory allocation.",
    category: "Operating Systems",
    difficulty: "Intermediate",
    icon: "database",
    route: "/user/explore/computer/tools/memory-allocation",
    keywords: ["memory allocation", "first fit", "best fit", "worst fit"],
  },

  // MATHEMATICS & COMPUTATIONAL SCIENCE (4)

  {
    id: "matrix-calculator",
    name: "Matrix Calculator",
    description:
      "Perform matrix addition, subtraction, multiplication, transpose, and inverse.",
    category: "Mathematics",
    difficulty: "Intermediate",
    icon: "grid-3x3",
    route: "/user/explore/computer/tools/matrix-calculator",
    keywords: ["matrix", "determinant", "inverse", "transpose", "multiplication"],
  },
  {
    id: "equation-solver",
    name: "Linear Equation Solver",
    description:
      "Solve systems of linear equations using computational methods.",
    category: "Mathematics",
    difficulty: "Intermediate",
    icon: "sigma",
    route: "/user/explore/computer/tools/equation-solver",
    keywords: ["linear equations", "gaussian elimination", "equations"],
  },
  {
    id: "numerical-methods",
    name: "Numerical Methods Calculator",
    description:
      "Solve equations using Bisection, Newton-Raphson, and Secant methods.",
    category: "Mathematics",
    difficulty: "Advanced",
    icon: "calculator",
    route: "/user/explore/computer/tools/numerical-methods",
    keywords: ["numerical methods", "bisection", "newton raphson", "secant"],
  },
  {
    id: "statistics-calculator",
    name: "Statistics Calculator",
    description:
      "Calculate mean, median, mode, variance, and standard deviation.",
    category: "Mathematics",
    difficulty: "Beginner",
    icon: "chart-column",
    route: "/user/explore/computer/tools/statistics-calculator",
    keywords: ["statistics", "mean", "median", "mode", "variance", "standard deviation"],
  },

  // OTHER CSE UTILITIES (2)

  {
    id: "code-complexity",
    name: "Code Complexity Analyzer",
    description:
      "Understand and estimate time and space complexity of algorithms.",
    category: "Others",
    difficulty: "Intermediate",
    icon: "activity",
    route: "/user/explore/computer/tools/code-complexity",
    keywords: ["big o", "time complexity", "space complexity", "algorithm analysis"],
  },
  {
    id: "hash-generator",
    name: "Hash Generator",
    description:
      "Generate SHA-256, SHA-384, and SHA-512 cryptographic hash values.",
    category: "Others",
    difficulty: "Beginner",
    icon: "shield-check",
    route: "/user/explore/computer/tools/hash-generator",
    keywords: ["hash", "sha256", "sha384", "sha512", "cryptography"],
  },
];

// ================= HELPER FUNCTIONS =================

export const getToolsByCategory = (
  category: ToolCategory | "All Tools"
): CSETool[] => {
  if (category === "All Tools") {
    return cseTools;
  }

  return cseTools.filter((tool) => tool.category === category);
};

export const searchTools = (query: string): CSETool[] => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return cseTools;
  }

  return cseTools.filter((tool) => {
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
