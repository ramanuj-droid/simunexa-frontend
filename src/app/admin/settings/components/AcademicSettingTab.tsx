
"use client";

import {
  GitBranch,
  BookOpen,
  GraduationCap,
  Ruler,
} from "lucide-react";

import "./AcademicSettingTab.scss";

export type AcademicTabKey =
  | "branches"
  | "subjects"
  | "degrees"
  | "units";

interface AcademicSettingTabProps {
  activeTab: AcademicTabKey;
  onTabChange: (tab: AcademicTabKey) => void;
}

const ACADEMIC_TABS = [
  {
    id: "branches",
    label: "Branches",
    icon: GitBranch,
  },
  {
    id: "subjects",
    label: "Subjects",
    icon: BookOpen,
  },
  {
    id: "degrees",
    label: "Degree Programs",
    icon: GraduationCap,
  },
  {
    id: "units",
    label: "Units & Measurements",
    icon: Ruler,
  },
] as const;

export default function AcademicSettingTab({
  activeTab,
  onTabChange,
}: AcademicSettingTabProps) {
  return (
    <div className="academic-setting-tabs">
      <div className="academic-setting-tabs__nav">
        {ACADEMIC_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              className={`academic-setting-tabs__item ${
                isActive ? "active" : ""
              }`}
              onClick={() =>
                onTabChange(tab.id as AcademicTabKey)
              }
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
