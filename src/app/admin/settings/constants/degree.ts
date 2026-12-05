
export const DEGREE_ITEMS_PER_PAGE = 5;

export const DEGREE_LEVELS = [
  "Diploma",
  "Undergraduate",
  "Postgraduate",
  "Doctorate",
] as const;

export type DegreeLevel = (typeof DEGREE_LEVELS)[number];

export interface Degree {
  id: string;
  name: string;
  code: string;
  level: DegreeLevel;
  duration: number;
  description: string;
  isActive: boolean;
}

export type DegreeFormData = Omit<Degree, "id">;

export const INITIAL_DEGREES: Degree[] = [
  {
    id: "1",
    name: "Bachelor of Technology",
    code: "BTECH",
    level: "Undergraduate",
    duration: 4,
    description: "Undergraduate engineering degree.",
    isActive: true,
  },
  {
    id: "2",
    name: "Bachelor of Engineering",
    code: "BE",
    level: "Undergraduate",
    duration: 4,
    description: "Undergraduate degree in engineering.",
    isActive: true,
  },
  {
    id: "3",
    name: "Master of Technology",
    code: "MTECH",
    level: "Postgraduate",
    duration: 2,
    description: "Postgraduate engineering degree.",
    isActive: true,
  },
  {
    id: "4",
    name: "Master of Engineering",
    code: "ME",
    level: "Postgraduate",
    duration: 2,
    description: "Postgraduate degree in engineering.",
    isActive: true,
  },
  {
    id: "5",
    name: "Diploma in Engineering",
    code: "DIP",
    level: "Diploma",
    duration: 3,
    description: "Diploma-level engineering programme.",
    isActive: true,
  },
  {
    id: "6",
    name: "Doctor of Philosophy",
    code: "PHD",
    level: "Doctorate",
    duration: 3,
    description: "Research-focused doctoral programme.",
    isActive: true,
  },
];
