"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { workspaceItems, engineeringBranches, resourceItems,} from "../constants/sidebar";
import "./UserSidebar.scss";

const SidebarIcon = ({ name }: { name: string }) => {
  const common = {
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V10Z" />
        </svg>
      );

    case "play":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="m7 4 13 8-13 8V4Z" />
        </svg>
      );

    case "flask":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="M9 3h6M10 3v7l-6 10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3M7 16h10" />
        </svg>
      );

    case "folder":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />
        </svg>
      );

    case "clock":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "settings":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4" />
          <circle cx="12" cy="12" r="5" />
        </svg>
      );

    case "zap":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />
        </svg>
      );

    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="M4 21V5l8-3 8 3v16M2 21h20M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1m-3 6v-4" />
        </svg>
      );

    case "workflow":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M9 6h6m-7 2 3 7m5-7-3 7" />
        </svg>
      );

    case "book":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="M4 5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 1-2-2V5Z" />
          <path d="M4 17a2 2 0 0 1 2-2h13M9 3v12" />
        </svg>
      );

    case "formula":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <path d="M18 4H8L5 20m0-16h14M3 12h8m-4-4 4 8" />
        </svg>
      );

    case "help":
      return (
        <svg viewBox="0 0 24 24" fill="none" {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9a2.5 2.5 0 1 1 4.5 1.5c-1.5 1.5-2 1.5-2 3.5m0 3h.01" />
        </svg>
      );

    default:
      return null;
  }
};

const UserSidebar = () => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedBranches, setExpandedBranches] = useState<string[]>([]);

  const toggleBranch = (branch: string) => {
    setExpandedBranches((previous) =>
      previous.includes(branch)
        ? previous.filter((item) => item !== branch)
        : [...previous, branch]
    );
  };

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/user" && pathname.startsWith(`${href}/`));

  return (
    <aside className={`user-sidebar ${ collapsed ? "user-sidebar--collapsed" : ""}`}>
      {/* SIDEBAR TOP */}
      <div className="user-sidebar__top">
        {!collapsed && (
          <span className="user-sidebar__section-title">
            WORKSPACE
          </span>
        )}

        <button
          type="button"
          className="user-sidebar__collapse"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d={collapsed ? "m9 5 7 7-7 7" : "m15 5-7 7 7 7"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="user-sidebar__scroll">
        {/* WORKSPACE LINKS */}
        <nav className="user-sidebar__group" aria-label="Workspace">
          {workspaceItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`user-sidebar__item ${
                isActive(item.href) ? "active" : ""
              }`}
            >
              <SidebarIcon name={item.icon} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* ENGINEERING */}
        <div className="user-sidebar__divider" />

        {!collapsed && (
          <span className="user-sidebar__section-title">
            ENGINEERING
          </span>
        )}

        <div className="user-sidebar__branches">
          {engineeringBranches.map((branch) => {
            const isExpanded = expandedBranches.includes(branch.label);
            const branchActive = isActive(branch.href);

            return (
              <div className="user-sidebar__branch" key={branch.label}>
                <div
                  className={`user-sidebar__branch-row ${
                    branchActive ? "active" : ""
                  }`}
                >
                  <Link
                    href={branch.href}
                    className="user-sidebar__branch-link"
                    title={collapsed ? branch.label : undefined}
                  >
                    <SidebarIcon name={branch.icon} />
                    {!collapsed && <span>{branch.label}</span>}
                  </Link>

                  {!collapsed && (
                    <button
                      type="button"
                      className={`user-sidebar__branch-toggle ${
                        isExpanded ? "open" : ""
                      }`}
                      onClick={() => toggleBranch(branch.label)}
                      aria-label={`Toggle ${branch.label} subjects`}
                      aria-expanded={isExpanded}
                    >
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="m7 10 5 5 5-5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  )}
                </div>

                {!collapsed && isExpanded && (
                  <div className="user-sidebar__subjects">
                    {branch.subjects.map((subject) => (
                      <Link key={subject.label} href={subject.href}
                        className={`user-sidebar__subject ${
                          isActive(subject.href) ? "active" : ""
                        }`}
                      >
                        <span className="user-sidebar__subject-dot" />
                        {subject.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* RESOURCES */}
        <div className="user-sidebar__divider" />

        {!collapsed && (
          <span className="user-sidebar__section-title">
            RESOURCES
          </span>
        )}

        <nav className="user-sidebar__group" aria-label="Resources">
          {resourceItems.map((item) => (
            <Link key={item.label}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={`user-sidebar__item ${
                isActive(item.href) ? "active" : ""
              }`}
            >
              <SidebarIcon name={item.icon} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </div>

      {/* STORAGE */}
      {!collapsed && (
        <div className="user-sidebar__storage">
          <div className="user-sidebar__storage-heading">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 16a4 4 0 0 1 4-4h1a5 5 0 0 1 9-2h1a4 4 0 1 1 0 8H7a4 4 0 0 1-4-2Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
            </svg>
            <span>Workspace Storage</span>
          </div>
          <div className="user-sidebar__storage-bar">
            <span />
          </div>
          <div className="user-sidebar__storage-info">
            <strong>2.4 GB</strong>
            <span>/ 10 GB</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default UserSidebar;