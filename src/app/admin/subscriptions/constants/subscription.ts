
export type SubscriptionStatus =
  | "Active"
  | "Expiring Soon"
  | "Expired";

export interface SubscriptionUser {
  id: string;
  userId: string;
  name: string;
  email: string;
  plan: string;
  startDate: string;
  endDate: string;
  status: SubscriptionStatus;
}

export const SUBSCRIPTION_STATUS_OPTIONS: SubscriptionStatus[] = [
  "Active",
  "Expiring Soon",
  "Expired",
];

export const SUBSCRIPTION_PAGE_SIZE = 5;

export const SUBSCRIPTION_STATUS_STYLES: Record<
  SubscriptionStatus,
  string
> = {
  Active: "active",
  "Expiring Soon": "expiring",
  Expired: "expired",
};

// Temporary sample data for UI development.
// Replace this with API data later.
export const INITIAL_SUBSCRIPTION_USERS: SubscriptionUser[] = [
  {
    id: "1",
    userId: "USR001",
    name: "Salar Ahmadi",
    email: "salar@example.com",
    plan: "Premium",
    startDate: "2025-01-15",
    endDate: "2025-02-15",
    status: "Active",
  },
  {
    id: "2",
    userId: "USR002",
    name: "Maryam Rahimi",
    email: "maryam@example.com",
    plan: "Pro",
    startDate: "2025-01-10",
    endDate: "2025-01-31",
    status: "Expiring Soon",
  },
  {
    id: "3",
    userId: "USR003",
    name: "Ali Karimi",
    email: "ali@example.com",
    plan: "Premium",
    startDate: "2024-12-20",
    endDate: "2025-01-20",
    status: "Expired",
  },
  {
    id: "4",
    userId: "USR004",
    name: "Neda Hosseini",
    email: "neda@example.com",
    plan: "Basic",
    startDate: "2025-01-05",
    endDate: "2025-02-05",
    status: "Active",
  },
  {
    id: "5",
    userId: "USR005",
    name: "Reza Moradi",
    email: "reza@example.com",
    plan: "Pro",
    startDate: "2024-12-28",
    endDate: "2025-01-28",
    status: "Active",
  },
];
