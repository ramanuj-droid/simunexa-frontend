
import Link from "next/link";
import {
  BookOpen,
  FileText,
  NotebookPen,
  Calculator,
  ClipboardList,
  GraduationCap,
  FileSpreadsheet,
  BookMarked,
  Library,
  Lightbulb,
  ClipboardCheck,
  BookCopy,
  ArrowRight,
  BookOpenCheck,
} from "lucide-react";

import "./MechanicalResources.scss";

const resources = [
  {
    title: "Subject Notes",
    slug: "subject-notes",
    icon: BookOpen,
  },
  {
    title: "Engineering Formula Sheets",
    slug: "formula-sheets",
    icon: FileSpreadsheet,
  },
  {
    title: "Solved Examples",
    slug: "solved-examples",
    icon: NotebookPen,
  },
  {
    title: "Numerical Problems",
    slug: "numerical-problems",
    icon: Calculator,
  },
  {
    title: "Previous Year Questions",
    slug: "previous-year-questions",
    icon: ClipboardList,
  },
  {
    title: "Practice Questions",
    slug: "practice-questions",
    icon: GraduationCap,
  },
  {
    title: "Lab Manuals",
    slug: "lab-manuals",
    icon: BookMarked,
  },
  {
    title: "Engineering Handbooks",
    slug: "engineering-handbooks",
    icon: Library,
  },
  {
    title: "Quick Revision Notes",
    slug: "quick-revision-notes",
    icon: FileText,
  },
  {
    title: "Concept Explanations",
    slug: "concept-explanations",
    icon: Lightbulb,
  },
  {
    title: "Assignments & Worksheets",
    slug: "assignments-worksheets",
    icon: ClipboardCheck,
  },
  {
    title: "Technical References",
    slug: "technical-references",
    icon: BookCopy,
  },
];

export default function MechanicalResources() {
  return (
    <section className="mechanical-resources">
      <div className="mechanical-resources__header">
        <div className="mechanical-resources__heading">
          <div className="mechanical-resources__heading-icon">
            <BookOpenCheck size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Learning Resources</h2>
            <p>
              Study materials, notes and references for Mechanical Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/mechanical/resources"
          className="mechanical-resources__view-all"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mechanical-resources__grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <Link
              href={`/user/explore/mechanical/resources/${resource.slug}`}
              key={resource.slug}
              className="mechanical-resources__card"
            >
              <div className="mechanical-resources__card-icon">
                <Icon size={19} strokeWidth={2.1} />
              </div>

              <span className="mechanical-resources__card-title">
                {resource.title}
              </span>

              <ArrowRight
                className="mechanical-resources__card-arrow"
                size={15}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
