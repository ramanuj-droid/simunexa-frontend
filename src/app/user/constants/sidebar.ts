
export interface SidebarItem {
  label: string;
  href: string;
  icon: string;
}

export interface EngineeringBranch extends SidebarItem {
  subjects: {
    label: string;
    href: string;
  }[];
}

// WORKSPACE NAVIGATION

export const workspaceItems: SidebarItem[] = [
  {
    label: "Home",
    href: "/user",
    icon: "home",
  },
  {
    label: "New Simulation",
    href: "/user/simulations",
    icon: "play",
  },
  {
    label: "Virtual Laboratory",
    href: "/user/laboratory",
    icon: "flask",
  },
  {
    label: "My Projects",
    href: "/user/projects",
    icon: "folder",
  },
  {
    label: "Recent Work",
    href: "/user/recent",
    icon: "clock",
  },
];

// ENGINEERING BRANCHES

export const engineeringBranches: EngineeringBranch[] = [
  {
    label: "Mechanical Engg.",
    href: "/user/explore/mechanical",
    icon: "settings",
    subjects: [
      {
        label: "Engineering Mechanics",
        href: "/user/explore/mechanical/mechanics",
      },
      {
        label: "Thermodynamics",
        href: "/user/explore/mechanical/thermodynamics",
      },
      {
        label: "Fluid Mechanics",
        href: "/user/explore/mechanical/fluid-mechanics",
      },
      {
        label: "Machine Design",
        href: "/user/explore/mechanical/machine-design",
      },
    ],
  },
  {
    label: "Electrical Engg.",
    href: "/user/explore/electrical",
    icon: "zap",
    subjects: [
      {
        label: "Circuit Theory",
        href: "/user/explore/electrical/circuit-theory",
      },
      {
        label: "Electrical Machines",
        href: "/user/explore/electrical/machines",
      },
      {
        label: "Power Systems",
        href: "/user/explore/electrical/power-systems",
      },
      {
        label: "Electronics",
        href: "/user/explore/electrical/electronics",
      },
    ],
  },
  {
    label: "Civil Engg.",
    href: "/user/explore/civil",
    icon: "building",
    subjects: [
      {
        label: "Structural Analysis",
        href: "/user/explore/civil/structural-analysis",
      },
      {
        label: "Surveying",
        href: "/user/explore/civil/surveying",
      },
      {
        label: "Fluid Mechanics",
        href: "/user/explore/civil/fluid-mechanics",
      },
      {
        label: "Construction Materials",
        href: "/user/explore/civil/materials",
      },
    ],
  },
  {
    label: "Control Systems",
    href: "/user/explore/control-systems",
    icon: "workflow",
    subjects: [
      {
        label: "Control Theory",
        href: "/user/explore/control-systems/control-theory",
      },
      {
        label: "PID Controllers",
        href: "/user/explore/control-systems/pid",
      },
      {
        label: "Automation",
        href: "/user/explore/control-systems/automation",
      },
      {
        label: "Robotics",
        href: "/user/explore/control-systems/robotics",
      },
    ],
  },
];

// RESOURCES

export const resourceItems: SidebarItem[] = [
  {
    label: "Documentation",
    href: "/user/documentation",
    icon: "book",
  },
  {
    label: "Formula Sheet",
    href: "/user/formulas",
    icon: "formula",
  },
  {
    label: "Help & Support",
    href: "/user/support",
    icon: "help",
  },
];
