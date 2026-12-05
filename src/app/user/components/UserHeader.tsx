
"use client";

import { useState } from "react";
import Link from "next/link";
import "./UserHeader.scss";

const navigation = [
  {
    label: "Workbench",
    href: "/user",
    icon: "workbench",
  },
  {
    label: "Explore",
    href: "/user/explore",
    icon: "explore",
  },
  {
    label: "Projects",
    href: "/user/projects",
    icon: "projects",
  },
  {
    label: "Library",
    href: "/user/library",
    icon: "library",
  },
  {
    label: "Tools",
    href: "/user/tools",
    icon: "tools",
  },
];

const NavIcon = ({ name }: { name: string }) => {
  switch (name) {
    case "workbench":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "explore":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3 4 21l8-4 8 4-8-18Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="m12 3 2.5 10.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "projects":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M3 10h18"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );

    case "library":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 1-2-2V5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M4 17a2 2 0 0 1 2-2h13M9 3v12"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );

    case "tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M14.5 6.5a5 5 0 0 0-6.7 6.7L3 18l3 3 4.8-4.8a5 5 0 0 0 6.7-6.7L14 14l-4-4 4.5-3.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return null;
  }
};

const UserHeader = () => {
  const [activeNav, setActiveNav] = useState("Workbench");
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  return (
    <header className="user-header">
      {/* BRAND */}
      <Link href="/user" className="user-header__brand">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <ellipse
            cx="24"
            cy="24"
            rx="8"
            ry="21"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="8"
            ry="21"
            transform="rotate(60 24 24)"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="8"
            ry="21"
            transform="rotate(120 24 24)"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <circle cx="24" cy="24" r="3" fill="currentColor" />
        </svg>

        <span>SimuNexa</span>
      </Link>

      {/* MAIN NAVIGATION */}
      <nav className="user-header__nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`user-header__nav-link ${
              activeNav === item.label ? "active" : ""
            }`}
            onClick={() => setActiveNav(item.label)}
          >
            <NavIcon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* RIGHT ACTIONS */}
      <div className="user-header__actions">
        {/* SEARCH */}
        <div className="user-header__search">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle
              cx="10.8"
              cy="10.8"
              r="6.8"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="m16 16 5 5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          <input
            type="search"
            placeholder="Search subjects, simulations, experiments..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="Search SimuNexa"
          />

          <kbd>Ctrl + K</kbd>
        </div>

        {/* NOTIFICATIONS */}
        <button
          type="button"
          className="user-header__notification"
          aria-label="Notifications"
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="user-header__notification-dot" />
        </button>

        {/* PROFILE */}
        <div className="user-header__profile-wrapper">
          <button
            type="button"
            className="user-header__profile"
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
            aria-label="Open user profile menu"
          >
            <div className="user-header__avatar">
              <span>R</span>
            </div>

            <span className="user-header__username">
              Rahul Sharma
            </span>

            <svg
              className={`user-header__chevron ${
                profileOpen ? "open" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m7 10 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {profileOpen && (
            <div className="user-header__dropdown">
              <div className="user-header__dropdown-user">
                <strong>Rahul Sharma</strong>
                <span>Student Account</span>
              </div>

              <Link
                href="/user/profile"
                onClick={() => setProfileOpen(false)}
              >
                <span>My Profile</span>
              </Link>

              <Link
                href="/user/settings"
                onClick={() => setProfileOpen(false)}
              >
                <span>Settings</span>
              </Link>

              <button
                type="button"
                onClick={() => setProfileOpen(false)}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default UserHeader;
