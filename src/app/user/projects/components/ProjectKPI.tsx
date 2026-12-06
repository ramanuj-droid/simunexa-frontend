
"use client";

import {
  Folder,
  FolderOpen,
  FileText,
  Users,
} from "lucide-react";

import "./ProjectKPI.scss";

const kpiData = [
  {
    id: 1,
    title: "Total Items",
    value: "24",
    icon: Folder,
    color: "orange",
  },
  {
    id: 2,
    title: "Projects",
    value: "08",
    icon: FolderOpen,
    color: "blue",
  },
  {
    id: 3,
    title: "Files",
    value: "16",
    icon: FileText,
    color: "purple",
  },
  {
    id: 4,
    title: "Shared with Me",
    value: "03",
    icon: Users,
    color: "green",
  },
];

export default function ProjectKPI() {
  return (
    <section className="project-kpi">
      <div className="project-kpi__grid">
        {kpiData.map((item) => {
          const Icon = item.icon;

          return (
            <div className="project-kpi__card" key={item.id}>
              <div
                className={`project-kpi__icon project-kpi__icon--${item.color}`}
              >
                <Icon size={25} strokeWidth={1.9} />
              </div>

              <div className="project-kpi__content">
                <p>{item.title}</p>
                <h3>{item.value}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
