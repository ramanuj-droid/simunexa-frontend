
export const BRANCH_ITEMS_PER_PAGE = 5;

export interface Branch {
  id: string;
  name: string;
  code: string;
  description: string;
  isActive: boolean;
}

export type BranchFormData = Omit<Branch, "id">;

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: "branch-1",
    name: "Computer Science Engineering",
    code: "CSE",
    description: "Computing, software development and computer systems.",
    isActive: true,
  },
  {
    id: "branch-2",
    name: "Electrical Engineering",
    code: "EE",
    description: "Electrical circuits, power systems and electrical machines.",
    isActive: true,
  },
  {
    id: "branch-3",
    name: "Electronics & Communication Engineering",
    code: "ECE",
    description: "Electronics, communication systems and signal processing.",
    isActive: true,
  },
  {
    id: "branch-4",
    name: "Mechanical Engineering",
    code: "ME",
    description: "Mechanics, thermodynamics, manufacturing and machine design.",
    isActive: true,
  },
  {
    id: "branch-5",
    name: "Civil Engineering",
    code: "CE",
    description: "Structural engineering, construction and infrastructure.",
    isActive: true,
  },
  {
    id: "branch-6",
    name: "Chemical Engineering",
    code: "CHE",
    description: "Chemical processes, reaction engineering and process design.",
    isActive: true,
  },
  {
    id: "branch-7",
    name: "Aerospace Engineering",
    code: "AE",
    description: "Aircraft, spacecraft and aerodynamics.",
    isActive: true,
  },
  {
    id: "branch-8",
    name: "Automobile Engineering",
    code: "AUTO",
    description: "Automotive systems, vehicle dynamics and manufacturing.",
    isActive: true,
  },
  {
    id: "branch-9",
    name: "Biomedical Engineering",
    code: "BME",
    description: "Engineering applications in healthcare and medical technology.",
    isActive: true,
  },
  {
    id: "branch-10",
    name: "Robotics & Automation",
    code: "RA",
    description: "Robotics, control systems and industrial automation.",
    isActive: false,
  },
];
