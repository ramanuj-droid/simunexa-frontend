
"use client";

import {
  Settings,
  Layers,
  Monitor,
  GraduationCap,
  FlaskConical,
  SlidersHorizontal,
} from "lucide-react";

import "./SettingTab.scss";

export type SettingTabKey =
  | "general"
  | "subscription"
  | "display"
  | "academic"
  | "simulation"
  | "system";

interface SettingTabProps {
  activeTab: SettingTabKey;
  onTabChange: (tab: SettingTabKey) => void;
}

const SETTING_TABS = [
  {
    id: "general",
    label: "General",
    icon: Settings,
  },
  {
    id: "subscription",
    label: "Subscription",
    icon: Layers,
  },
  {
    id: "display",
    label: "Display & Appearance",
    icon: Monitor,
  },
  {
    id: "academic",
    label: "Academic",
    icon: GraduationCap,
  },
  {
    id: "simulation",
    label: "Simulation",
    icon: FlaskConical,
  },
  {
    id: "system",
    label: "System",
    icon: SlidersHorizontal,
  },
] satisfies {
  id: SettingTabKey;
  label: string;
  icon: typeof Settings;
}[];

export default function SettingTab({
  activeTab,
  onTabChange,
}: SettingTabProps) {
  return (
    <div className="setting-tabs">
      <nav
        className="setting-tabs__navigation"
        aria-label="Settings sections"
      >
        {SETTING_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              className={`setting-tabs__item ${
                isActive ? "active" : ""
              }`}
              onClick={() => onTabChange(tab.id)}
              aria-pressed={isActive}
            >
              <Icon size={21} strokeWidth={2} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
