
"use client";

import Link from "next/link";
import {
  BookOpen,
  Calculator,
  FileText,
  ClipboardList,
  GraduationCap,
  BookMarked,
  FlaskConical,
  Library,
  NotebookPen,
  Lightbulb,
  FolderOpen,
  FileCheck,
  ArrowUpRight,
} from "lucide-react";

import "./ComputerResources.scss";

const resources = [
  {
    title: "Subject Notes",
    description: "Structured notes covering core CSE subjects.",
    icon: BookOpen,
    color: "blue",
    slug: "subject-notes",
  },
  {
    title: "Programming Cheat Sheets",
    description: "Quick syntax references for popular programming languages.",
    icon: Calculator,
    color: "purple",
    slug: "programming-cheat-sheets",
  },
  {
    title: "Solved DSA Problems",
    description: "Step-by-step solutions to data structures and algorithms.",
    icon: FileText,
    color: "orange",
    slug: "solved-dsa-problems",
  },
  {
    title: "Practice Questions",
    description: "Topic-wise questions to test your technical knowledge.",
    icon: ClipboardList,
    color: "green",
    slug: "practice-questions",
  },
  {
    title: "Previous Year Questions",
    description: "Prepare with previous examination questions.",
    icon: GraduationCap,
    color: "pink",
    slug: "previous-year-questions",
  },
  {
    title: "GATE CSE Preparation",
    description: "Study materials and practice resources for GATE CSE.",
    icon: BookMarked,
    color: "indigo",
    slug: "gate-cse-preparation",
  },
  {
    title: "Programming Lab Manuals",
    description: "Practical exercises and programming experiment guides.",
    icon: FlaskConical,
    color: "cyan",
    slug: "programming-lab-manuals",
  },
  {
    title: "Computer Science Handbooks",
    description: "Reference material for important computer science concepts.",
    icon: Library,
    color: "yellow",
    slug: "computer-science-handbooks",
  },
  {
    title: "Quick Revision Notes",
    description: "Concise notes for faster exam preparation.",
    icon: NotebookPen,
    color: "purple",
    slug: "quick-revision-notes",
  },
  {
    title: "Concept Explanations",
    description: "Understand programming and computing concepts clearly.",
    icon: Lightbulb,
    color: "orange",
    slug: "concept-explanations",
  },
  {
    title: "Assignments & Worksheets",
    description: "Exercises and worksheets for regular practice.",
    icon: FolderOpen,
    color: "green",
    slug: "assignments-worksheets",
  },
  {
    title: "Technical References",
    description: "Additional technical reading and documentation.",
    icon: FileCheck,
    color: "blue",
    slug: "technical-references",
  },
];

export default function ComputerResources() {
  return (
    <section className="computer-resources">
      <div className="computer-resources__header">
        <div className="computer-resources__heading">
          <div className="computer-resources__heading-icon">
            <BookOpen size={21} />
          </div>

          <div>
            <h2>Learning Resources</h2>
            <p>
              Study materials and references for Computer Science Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/computer/resources"
          className="computer-resources__view-all"
        >
          View All Resources
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="computer-resources__grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <Link
              href={`/user/explore/computer/resources/${resource.slug}`}
              className="computer-resources__card"
              key={resource.slug}
            >
              <div
                className={`computer-resources__card-icon ${resource.color}`}
              >
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="computer-resources__card-content">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </div>

              <ArrowUpRight
                className="computer-resources__card-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
