
export type SupportPriority = "High" | "Medium" | "Low" | "Urgent";

export type SupportStatus =
  | "Open"
  | "In Progress"
  | "Resolved"
  | "Closed";

export interface SupportTicket {
  id: string;
  ticketId: string;
  subject: string;
  category: string;
  priority: SupportPriority;
  status: SupportStatus;
  lastUpdated: string;
  description: string;
  createdAt: string;
}

export const supportTickets: SupportTicket[] = [
  {
    id: "1",
    ticketId: "SNX-10524",
    subject: "Simulation not working in ECE tool",
    category: "Simulations",
    priority: "High",
    status: "In Progress",
    lastUpdated: "Dec 03, 2026 10:24 AM",
    description:
      "The ECE simulation is not producing the expected output when I run the circuit.",
    createdAt: "Dec 02, 2026 09:15 AM",
  },
  {
    id: "2",
    ticketId: "SNX-10487",
    subject: "Unable to save my project",
    category: "Projects",
    priority: "Medium",
    status: "Open",
    lastUpdated: "Dec 02, 2026 04:16 PM",
    description:
      "I am unable to save changes to my engineering project.",
    createdAt: "Dec 02, 2026 02:30 PM",
  },
  {
    id: "3",
    ticketId: "SNX-10421",
    subject: "Formula sheet download issue",
    category: "Formula Sheet",
    priority: "Medium",
    status: "Resolved",
    lastUpdated: "Dec 01, 2026 11:03 AM",
    description:
      "The formula sheet PDF was not downloading correctly.",
    createdAt: "Nov 30, 2026 03:45 PM",
  },
  {
    id: "4",
    ticketId: "SNX-10398",
    subject: "Request for a new tool (FFT)",
    category: "Tools",
    priority: "Low",
    status: "Closed",
    lastUpdated: "Nov 29, 2026 05:47 AM",
    description:
      "I would like to request a Fast Fourier Transform tool.",
    createdAt: "Nov 28, 2026 01:20 PM",
  },
];
