
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GitBranch,
  BookOpen,
  Cpu,
  FlaskConical,
  CreditCard,
  ChartNoAxesCombined,
  Headset,
  Settings,
  Activity,
  LogOut,
} from "lucide-react";

import { ADMIN_SIDEBAR_ITEMS } from "../constants/adminSidebar";
import "./AdminSidebar.scss";

const iconMap = {
  LayoutDashboard,
  Users,
  GitBranch,
  BookOpen,
  Cpu,
  FlaskConical,
  CreditCard,
  ChartNoAxesCombined,
  Headset,
  Settings,
};

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar">
      {/* Logo */}
      <div className="admin-sidebar__brand">
        <div className="admin-sidebar__logo">
          <Activity size={24} />
        </div>

        <div>
          <h2>
            Simu<span>Nexa</span>
          </h2>
          <p>ADMIN PANEL</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="admin-sidebar__navigation">
        <p className="admin-sidebar__label">MENU</p>

        <nav>
          {ADMIN_SIDEBAR_ITEMS.map((item) => {
            const Icon =
              iconMap[item.icon as keyof typeof iconMap];

            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`admin-sidebar__link ${
                  isActive ? "active" : ""
                }`}
              >
                <Icon size={19} strokeWidth={2} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="admin-sidebar__bottom">
        <div className="admin-sidebar__profile">
          <div className="admin-sidebar__avatar">A</div>

          <div className="admin-sidebar__profile-info">
            <h4>Administrator</h4>
            <p>Super Admin</p>
          </div>
        </div>

        <button className="admin-sidebar__logout">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
