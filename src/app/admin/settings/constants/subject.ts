
export const SUBJECT_ITEMS_PER_PAGE = 5;

export interface Subject {
  id: string;
  name: string;
  code: string;
  branches: string[];
  description: string;
  isActive: boolean;
}

export type SubjectFormData = Omit<Subject, "id">;

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: "subject-1",
    name: "Engineering Mathematics",
    code: "MATH101",
    branches: ["Computer Science Engineering", "Electrical Engineering", "Mechanical Engineering"],
    description: "Mathematical foundations for engineering applications.",
    isActive: true,
  },
  {
    id: "subject-2",
    name: "Engineering Physics",
    code: "PHY101",
    branches: ["Electrical Engineering", "Mechanical Engineering", "Civil Engineering"],
    description: "Fundamental principles of physics used in engineering.",
    isActive: true,
  },
  {
    id: "subject-3",
    name: "Engineering Chemistry",
    code: "CHEM101",
    branches: ["Chemical Engineering", "Civil Engineering"],
    description: "Chemical principles and material properties.",
    isActive: true,
  },
  {
    id: "subject-4",
    name: "Data Structures and Algorithms",
    code: "CSE201",
    branches: ["Computer Science Engineering"],
    description: "Data structures, algorithms and computational problem solving.",
    isActive: true,
  },
  {
    id: "subject-5",
    name: "Database Management Systems",
    code: "CSE202",
    branches: ["Computer Science Engineering"],
    description: "Database architecture, SQL and data management.",
    isActive: true,
  },
  {
    id: "subject-6",
    name: "Digital Electronics",
    code: "ECE201",
    branches: ["Electronics & Communication Engineering", "Electrical Engineering"],
    description: "Digital logic circuits and electronic systems.",
    isActive: true,
  },
  {
    id: "subject-7",
    name: "Circuit Theory",
    code: "EE201",
    branches: ["Electrical Engineering", "Electronics & Communication Engineering"],
    description: "Analysis of electrical networks and circuits.",
    isActive: true,
  },
  {
    id: "subject-8",
    name: "Thermodynamics",
    code: "ME201",
    branches: ["Mechanical Engineering", "Chemical Engineering"],
    description: "Energy, heat transfer and thermodynamic systems.",
    isActive: true,
  },
  {
    id: "subject-9",
    name: "Fluid Mechanics",
    code: "ME202",
    branches: ["Mechanical Engineering", "Civil Engineering", "Chemical Engineering"],
    description: "Fluid properties, flow behaviour and fluid systems.",
    isActive: true,
  },
  {
    id: "subject-10",
    name: "Structural Analysis",
    code: "CE201",
    branches: ["Civil Engineering"],
    description: "Analysis of forces and behaviour in structures.",
    isActive: true,
  },
  {
    id: "subject-11",
    name: "Signals and Systems",
    code: "ECE202",
    branches: ["Electronics & Communication Engineering", "Electrical Engineering"],
    description: "Continuous and discrete-time signal analysis.",
    isActive: true,
  },
  {
    id: "subject-12",
    name: "Control Systems",
    code: "EE301",
    branches: ["Electrical Engineering", "Mechanical Engineering", "Robotics & Automation"],
    description: "Feedback systems, stability and control engineering.",
    isActive: false,
  },
];
