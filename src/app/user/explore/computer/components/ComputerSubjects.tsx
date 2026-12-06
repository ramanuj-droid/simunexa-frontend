
"use client";

import Link from "next/link";
import {
  Code2,
  Database,
  BrainCircuit,
  Network,
  Monitor,
  Cpu,
  ShieldCheck,
  Globe,
  Binary,
  Smartphone,
  Workflow,
  Boxes,
  ArrowUpRight,
} from "lucide-react";

import "./ComputerSubjects.scss";

const subjects = [
  {
    title: "Programming Fundamentals",
    description: "Learn programming logic, algorithms, and coding basics.",
    icon: Code2,
    color: "blue",
    slug: "programming-fundamentals",
  },
  {
    title: "Data Structures & Algorithms",
    description: "Explore data structures, searching, and sorting algorithms.",
    icon: Workflow,
    color: "purple",
    slug: "data-structures-algorithms",
  },
  {
    title: "Database Management Systems",
    description: "Understand database design, SQL, and data management.",
    icon: Database,
    color: "orange",
    slug: "database-management-systems",
  },
  {
    title: "Operating Systems",
    description: "Study processes, memory management, and scheduling.",
    icon: Monitor,
    color: "green",
    slug: "operating-systems",
  },
  {
    title: "Computer Networks",
    description: "Explore networking protocols and communication systems.",
    icon: Network,
    color: "cyan",
    slug: "computer-networks",
  },
  {
    title: "Artificial Intelligence",
    description: "Learn intelligent systems and AI problem-solving methods.",
    icon: BrainCircuit,
    color: "pink",
    slug: "artificial-intelligence",
  },
  {
    title: "Machine Learning",
    description: "Understand models, training, and predictive algorithms.",
    icon: Boxes,
    color: "indigo",
    slug: "machine-learning",
  },
  {
    title: "Computer Organization",
    description: "Study processors, memory, and computer architecture.",
    icon: Cpu,
    color: "yellow",
    slug: "computer-organization",
  },
  {
    title: "Cyber Security",
    description: "Learn security principles, threats, and protection methods.",
    icon: ShieldCheck,
    color: "green",
    slug: "cyber-security",
  },
  {
    title: "Web Technologies",
    description: "Explore frontend, backend, and web application development.",
    icon: Globe,
    color: "blue",
    slug: "web-technologies",
  },
  {
    title: "Theory of Computation",
    description: "Understand automata, formal languages, and computability.",
    icon: Binary,
    color: "purple",
    slug: "theory-of-computation",
  },
  {
    title: "Software Engineering",
    description: "Study software design, testing, and development processes.",
    icon: Smartphone,
    color: "orange",
    slug: "software-engineering",
  },
];

export default function ComputerSubjects() {
  return (
    <section className="computer-subjects">
      <div className="computer-subjects__header">
        <div className="computer-subjects__heading">
          <div className="computer-subjects__heading-icon">
            <Code2 size={21} />
          </div>

          <div>
            <h2>Core Subjects</h2>
            <p>
              Explore the fundamental subjects of Computer Science Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/computer/subjects"
          className="computer-subjects__view-all"
        >
          View All Subjects
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="computer-subjects__grid">
        {subjects.map((subject) => {
          const Icon = subject.icon;

          return (
            <Link
              href={`/user/explore/computer/subjects/${subject.slug}`}
              className="computer-subjects__card"
              key={subject.slug}
            >
              <div
                className={`computer-subjects__card-icon ${subject.color}`}
              >
                <Icon size={25} strokeWidth={1.8} />
              </div>

              <h3>{subject.title}</h3>

              <p>{subject.description}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
