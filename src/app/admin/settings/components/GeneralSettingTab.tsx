
"use client";

import {
  UserRound,
  Monitor,
  Bell,
  FileText,
} from "lucide-react";

import "./GeneralSettingTab.scss";

export type GeneralTabKey =
  | "profile"
  | "display"
  | "notifications"
  | "terms";

interface GeneralSettingTabProps {
  activeTab: GeneralTabKey;
  onTabChange: (tab: GeneralTabKey) => void;
}

const GENERAL_TABS = [
  {
    id: "profile",
    label: "Profile",
    icon: UserRound,
  },
  {
    id: "display",
    label: "Display",
    icon: Monitor,
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
  },
  {
    id: "terms",
    label: "Terms & Conditions",
    icon: FileText,
  },
] satisfies {
  id: GeneralTabKey;
  label: string;
  icon: typeof UserRound;
}[];

export default function GeneralSettingTab({
  activeTab,
  onTabChange,
}: GeneralSettingTabProps) {
  return (
    <div className="general-setting-tabs">
      <nav className="general-setting-tabs__navigation">
        {GENERAL_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              className={`general-setting-tabs__item ${
                isActive ? "active" : ""
              }`}
              onClick={() => onTabChange(tab.id)}
              aria-pressed={isActive}
            >
              <Icon size={20} strokeWidth={2} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
