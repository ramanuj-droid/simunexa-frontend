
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

import "./CivilResources.scss";

const resources = [
  {
    title: "Subject Notes",
    description: "Structured notes covering core civil engineering subjects.",
    icon: BookOpen,
    color: "blue",
    slug: "subject-notes",
  },
  {
    title: "Civil Engineering Formula Sheets",
    description: "Important formulas for quick reference and revision.",
    icon: Calculator,
    color: "purple",
    slug: "formula-sheets",
  },
  {
    title: "Solved Numerical Problems",
    description: "Step-by-step solutions to civil engineering problems.",
    icon: FileText,
    color: "orange",
    slug: "solved-numericals",
  },
  {
    title: "Practice Questions",
    description: "Topic-wise questions to test your understanding.",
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
    title: "GATE Preparation",
    description: "Study resources and practice material for GATE Civil.",
    icon: BookMarked,
    color: "indigo",
    slug: "gate-preparation",
  },
  {
    title: "Civil Engineering Lab Manuals",
    description: "Experiment procedures and laboratory instructions.",
    icon: FlaskConical,
    color: "cyan",
    slug: "lab-manuals",
  },
  {
    title: "Civil Engineering Handbooks",
    description: "Reference material for civil engineering concepts.",
    icon: Library,
    color: "yellow",
    slug: "engineering-handbooks",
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
    description: "Understand important engineering concepts clearly.",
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
    description: "Additional technical reading and reference material.",
    icon: FileCheck,
    color: "blue",
    slug: "technical-references",
  },
];

export default function CivilResources() {
  return (
    <section className="civil-resources">
      <div className="civil-resources__header">
        <div className="civil-resources__heading">
          <div className="civil-resources__heading-icon">
            <BookOpen size={21} />
          </div>

          <div>
            <h2>Learning Resources</h2>
            <p>
              Study materials and references for civil engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/civil/resources"
          className="civil-resources__view-all"
        >
          View All Resources
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="civil-resources__grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <Link
              href={`/user/explore/civil/resources/${resource.slug}`}
              className="civil-resources__card"
              key={resource.slug}
            >
              <div className={`civil-resources__card-icon ${resource.color}`}>
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="civil-resources__card-content">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </div>

              <ArrowUpRight
                className="civil-resources__card-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
