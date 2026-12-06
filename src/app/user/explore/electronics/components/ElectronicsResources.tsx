
"use client";

import Link from "next/link";
import {
  BookOpen,
  FileText,
  Calculator,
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

import "./ElectronicsResources.scss";

const resources = [
  {
    title: "Subject Notes",
    description: "Structured notes covering core ECE subjects.",
    icon: BookOpen,
    color: "blue",
    slug: "subject-notes",
  },
  {
    title: "Electronics Formula Sheets",
    description: "Important formulas for quick reference and revision.",
    icon: Calculator,
    color: "purple",
    slug: "formula-sheets",
  },
  {
    title: "Solved Circuit Problems",
    description: "Step-by-step solutions to electronics problems.",
    icon: FileText,
    color: "orange",
    slug: "solved-circuit-problems",
  },
  {
    title: "Numerical Problems",
    description: "Practice numerical questions from ECE subjects.",
    icon: ClipboardList,
    color: "green",
    slug: "numerical-problems",
  },
  {
    title: "Previous Year Questions",
    description: "Prepare with previous examination questions.",
    icon: GraduationCap,
    color: "pink",
    slug: "previous-year-questions",
  },
  {
    title: "Practice Questions",
    description: "Test your understanding with topic-wise questions.",
    icon: BookMarked,
    color: "indigo",
    slug: "practice-questions",
  },
  {
    title: "ECE Lab Manuals",
    description: "Experiment procedures and laboratory instructions.",
    icon: FlaskConical,
    color: "cyan",
    slug: "lab-manuals",
  },
  {
    title: "Electronics Handbooks",
    description: "Reference material for electronics engineering.",
    icon: Library,
    color: "yellow",
    slug: "electronics-handbooks",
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
    description: "Understand important ECE concepts clearly.",
    icon: Lightbulb,
    color: "orange",
    slug: "concept-explanations",
  },
  {
    title: "Assignments & Worksheets",
    description: "Downloadable exercises for regular practice.",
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

export default function EceResources() {
  return (
    <section className="ece-resources">
      <div className="ece-resources__header">
        <div className="ece-resources__heading">
          <div className="ece-resources__heading-icon">
            <BookOpen size={21} />
          </div>

          <div>
            <h2>Learning Resources</h2>
            <p>Study materials and references for electronics engineering</p>
          </div>
        </div>

        <Link
          href="/user/explore/ece/resources"
          className="ece-resources__view-all"
        >
          View all resources
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="ece-resources__grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <Link
              href={`/user/explore/ece/resources/${resource.slug}`}
              className="ece-resources__card"
              key={resource.slug}
            >
              <div className={`ece-resources__card-icon ${resource.color}`}>
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="ece-resources__card-content">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </div>

              <ArrowUpRight
                className="ece-resources__card-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
