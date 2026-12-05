
"use client";

import "./SupportTabs.scss";

export type SupportTabKey = "user" | "guest";

interface SupportTabsProps {
  activeTab: SupportTabKey;
  onChange: (tab: SupportTabKey) => void;
}

const SupportTabs = ({ activeTab, onChange }: SupportTabsProps) => {
  const tabs: {
    id: SupportTabKey;
    label: string;
    icon: string;
  }[] = [
    {
      id: "user",
      label: "User Support",
      icon: "ri-user-line",
    },
    {
      id: "guest",
      label: "Guest Support",
      icon: "ri-user-3-line",
    },
  ];

  return (
    <div className="support-tabs" role="tablist" aria-label="Support categories">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          id={`support-tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          aria-controls={`support-panel-${tab.id}`}
          className={`support-tabs__item ${
            activeTab === tab.id ? "active" : ""
          }`}
          onClick={() => onChange(tab.id)}
        >
          <i className={tab.icon} />
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

export default SupportTabs;
