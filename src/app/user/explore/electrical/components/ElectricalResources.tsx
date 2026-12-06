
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

import "./ElectricalResources.scss";

const resources = [
  {
    title: "Subject Notes",
    slug: "subject-notes",
    icon: BookOpen,
  },
  {
    title: "Electrical Formula Sheets",
    slug: "formula-sheets",
    icon: FileSpreadsheet,
  },
  {
    title: "Solved Circuit Problems",
    slug: "solved-circuit-problems",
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
    title: "Electrical Lab Manuals",
    slug: "lab-manuals",
    icon: BookMarked,
  },
  {
    title: "Electrical Handbooks",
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

export default function ElectricalResources() {
  return (
    <section className="electrical-resources">
      <div className="electrical-resources__header">
        <div className="electrical-resources__heading">
          <div className="electrical-resources__heading-icon">
            <BookOpenCheck size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Learning Resources</h2>
            <p>
              Study materials, notes and references for Electrical Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/electrical/resources"
          className="electrical-resources__view-all"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="electrical-resources__grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <Link
              href={`/user/explore/electrical/resources/${resource.slug}`}
              key={resource.slug}
              className="electrical-resources__card"
            >
              <div className="electrical-resources__card-icon">
                <Icon size={19} strokeWidth={2.1} />
              </div>

              <span className="electrical-resources__card-title">
                {resource.title}
              </span>

              <ArrowRight
                className="electrical-resources__card-arrow"
                size={15}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
