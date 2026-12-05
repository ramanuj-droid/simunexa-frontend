"use client";

import { Search, Bell, Menu, ChevronDown,} from "lucide-react";
import "./AdminHeader.scss";

interface AdminHeaderProps {
  onMenuClick?: () => void;
  title?: string;
  subtitle?: string;
}

export default function AdminHeader({
  onMenuClick,
  title = "Dashboard",
  subtitle = "Welcome back to SimuNexa Admin",
}: AdminHeaderProps) {
  return (
    <header className="admin-header">

      {/* Left Section */}
      <div className="admin-header__left">
        <button
          className="admin-header__menu"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>

        <div className="admin-header__heading">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="admin-header__right">

        {/* Notifications */}
        <button
          className="admin-header__notification"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="admin-header__notification-dot" />
        </button>

        {/* Divider */}
        <div className="admin-header__divider" />

        {/* Profile */}
        <button className="admin-header__profile">
          <div className="admin-header__avatar">A</div>

          <div className="admin-header__profile-info">
            <h4>Administrator</h4>
            <p>Super Admin</p>
          </div>

          <ChevronDown
            size={16}
            className="admin-header__profile-arrow"
          />
        </button>

      </div>
    </header>
  );
}