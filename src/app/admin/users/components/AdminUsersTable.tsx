
"use client";

import {
  Eye,
  Trash2,
} from "lucide-react";

import "./AdminUsersTable.scss";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: "Admin" | "Instructor" | "Student";
  engineeringField: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

interface AdminUsersTableProps {
  users?: AdminUser[];
  onView?: (user: AdminUser) => void;
  onDelete?: (user: AdminUser) => void;
}

const INITIAL_USERS: AdminUser[] = [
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

export default function AdminUsersTable({
  users = INITIAL_USERS,
  onView,
  onDelete,
}: AdminUsersTableProps) {
  const handleDelete = (user: AdminUser) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`
    );

    if (confirmed) {
      onDelete?.(user);
    }
  };

  return (
    <section className="admin-users-table">
      <div className="admin-users-table__wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Engineering Field</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="admin-users-table__user">
                      <div className="admin-users-table__avatar">
                        {user.initials}
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td>
                    <span
                      className={`admin-users-table__role admin-users-table__role--${user.role.toLowerCase()}`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td>
                    <span className="admin-users-table__field">
                      {user.engineeringField}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`admin-users-table__status admin-users-table__status--${user.status.toLowerCase()}`}
                    >
                      <span className="admin-users-table__status-dot" />
                      {user.status}
                    </span>
                  </td>

                  <td>{user.createdAt}</td>

                  <td>
                    <div className="admin-users-table__actions">
                      <button
                        type="button"
                        className="admin-users-table__action admin-users-table__action--view"
                        title="View user"
                        aria-label={`View ${user.name}`}
                        onClick={() => onView?.(user)}
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        type="button"
                        className="admin-users-table__action admin-users-table__action--delete"
                        title="Delete user"
                        aria-label={`Delete ${user.name}`}
                        onClick={() => handleDelete(user)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="admin-users-table__empty">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
