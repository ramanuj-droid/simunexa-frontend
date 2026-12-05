
import {
  Users,
  UserCheck,
  UserX,
  GraduationCap,
} from "lucide-react";

import "./AdminUsersKPI.scss";

type KPIColor = "orange" | "green" | "red" | "blue";

interface KPIItem {
  id: number;
  title: string;
  value: string;
  icon: React.ElementType;
  color: KPIColor;
  description: string;
}

const KPI_DATA: KPIItem[] = [
  {
    id: 1,
    title: "Total Users",
    value: "1,248",
    icon: Users,
    color: "orange",
    description: "All registered users",
  },
  {
    id: 2,
    title: "Active Users",
    value: "1,186",
    icon: UserCheck,
    color: "green",
    description: "Currently active accounts",
  },
  {
    id: 3,
    title: "Inactive Users",
    value: "36",
    icon: UserX,
    color: "red",
    description: "Inactive accounts",
  },
  {
    id: 4,
    title: "Engineering Fields",
    value: "12",
    icon: GraduationCap,
    color: "blue",
    description: "Available engineering disciplines",
  },
];

export default function AdminUsersKPI() {
  return (
    <section className="admin-users-kpi">
      {KPI_DATA.map((item) => {
        const Icon = item.icon;

        return (
          <div
            className={`admin-users-kpi__card admin-users-kpi__card--${item.color}`}
            key={item.id}
          >
            <div className="admin-users-kpi__icon">
              <Icon size={25} strokeWidth={2.2} />
            </div>

            <div className="admin-users-kpi__content">
              <h3>{item.value}</h3>
              <p className="admin-users-kpi__title">
                {item.title}
              </p>
              <span>{item.description}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
