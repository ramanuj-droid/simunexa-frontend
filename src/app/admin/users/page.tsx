
"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import AdminUsersKPI from "./components/AdminUsersKPI";
import AdminUsersTable, {
  type AdminUser,
} from "./components/AdminUsersTable";

import "./users.scss";

const USERS_DATA: AdminUser[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@simunexa.com",
    initials: "JD",
    role: "Admin",
    engineeringField: "Computer Science",
    status: "Active",
    createdAt: "Jan 20, 2026",
  },
  {
    id: "2",
    name: "Sarah Ahmed",
    email: "sarah.ahmed@simunexa.com",
    initials: "SA",
    role: "Instructor",
    engineeringField: "Electrical Engineering",
    status: "Active",
    createdAt: "Jan 18, 2026",
  },
  {
    id: "3",
    name: "Muhammad Ali",
    email: "m.ali@simunexa.com",
    initials: "MA",
    role: "Student",
    engineeringField: "Mechanical Engineering",
    status: "Active",
    createdAt: "Jan 16, 2026",
  },
  {
    id: "4",
    name: "Fatima Saleem",
    email: "fatima.saleem@simunexa.com",
    initials: "FS",
    role: "Student",
    engineeringField: "Civil Engineering",
    status: "Active",
    createdAt: "Jan 15, 2026",
  },
  {
    id: "5",
    name: "Ali Hassan",
    email: "ali.hassan@simunexa.com",
    initials: "AH",
    role: "Instructor",
    engineeringField: "Electronics Engineering",
    status: "Inactive",
    createdAt: "Jan 10, 2026",
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(USERS_DATA);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 5;

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "All Roles" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDeleteUser = (user: AdminUser) => {
    setUsers((prevUsers) =>
      prevUsers.filter((item) => item.id !== user.id)
    );
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleRoleFilter = (value: string) => {
    setRoleFilter(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="admin-users-page">
      <AdminUsersKPI />

      <div className="admin-users-page__filters">
        <div className="admin-users-page__search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => handleRoleFilter(e.target.value)}
        >
          <option>All Roles</option>
          <option>Admin</option>
          <option>Instructor</option>
          <option>Student</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => handleStatusFilter(e.target.value)}
        >
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      <AdminUsersTable
        users={paginatedUsers}
        onDelete={handleDeleteUser}
      />

      <div className="admin-users-page__pagination">
        <p>
          Showing{" "}
          {filteredUsers.length === 0
            ? 0
            : (currentPage - 1) * ITEMS_PER_PAGE + 1}
          {" - "}
          {Math.min(
            currentPage * ITEMS_PER_PAGE,
            filteredUsers.length
          )}{" "}
          of {filteredUsers.length} users
        </p>

        <div className="admin-users-page__pagination-actions">
          <button
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((prev) => Math.max(1, prev - 1))
            }
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage >= totalPages}
            onClick={() =>
              setCurrentPage((prev) =>
                Math.min(totalPages, prev + 1)
              )
            }
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
