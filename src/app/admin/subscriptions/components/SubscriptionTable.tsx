
"use client";

import { useMemo, useState } from "react";
import "./SubscriptionTable.scss";

import {
  SubscriptionUser,
  SUBSCRIPTION_PAGE_SIZE,
  SUBSCRIPTION_STATUS_STYLES,
} from "../constants/subscription";

interface SubscriptionTableProps {
  users: SubscriptionUser[];
  onView: (user: SubscriptionUser) => void;
  onDelete: (id: string) => void;
}

const SubscriptionTable = ({
  users,
  onView,
  onDelete,
}: SubscriptionTableProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // ================= SEARCH =================

  const filteredUsers = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return users;

    return users.filter((user) =>
      [
        user.name,
        user.email,
        user.userId,
        user.plan,
        user.status,
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [users, search]);

  // ================= PAGINATION =================

  const totalPages = Math.ceil(
    filteredUsers.length / SUBSCRIPTION_PAGE_SIZE
  );

  const startIndex = (currentPage - 1) * SUBSCRIPTION_PAGE_SIZE;

  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + SUBSCRIPTION_PAGE_SIZE
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDelete = (user: SubscriptionUser) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the subscription for ${user.name}?`
    );

    if (confirmed) {
      onDelete(user.id);
    }
  };

  // ================= DATE FORMAT =================

  const formatDate = (date: string) => {
    if (!date) return "-";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="subscription-table-card">
      {/* TABLE HEADER */}
      <div className="subscription-table-card__header">
        <div>
          <h2>Subscribed Users</h2>
          <p>
            A list of users who have an active or past subscription.
          </p>
        </div>

        <div className="subscription-table-search">
          <i className="ri-search-line" />

          <input
            type="text"
            placeholder="Search by name, email or plan..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="subscription-table-wrapper">
        <table className="subscription-table">
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>Plan</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.length > 0 ? (
              paginatedUsers.map((user, index) => (
                <tr key={user.id}>
                  <td>{startIndex + index + 1}</td>

                  {/* USER */}
                  <td>
                    <div className="subscription-user">
                      <div className="subscription-user__avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>

                      <div className="subscription-user__info">
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  {/* PLAN */}
                  <td>
                    <span className="subscription-plan">
                      <i className="ri-vip-crown-line" />
                      {user.plan}
                    </span>
                  </td>

                  {/* DATES */}
                  <td>{formatDate(user.startDate)}</td>
                  <td>{formatDate(user.endDate)}</td>

                  {/* STATUS */}
                  <td>
                    <span
                      className={`subscription-status subscription-status--${
                        SUBSCRIPTION_STATUS_STYLES[user.status]
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td>
                    <div className="subscription-actions">
                      <button
                        type="button"
                        className="subscription-actions__view"
                        title="View subscription"
                        onClick={() => onView(user)}
                      >
                        <i className="ri-eye-line" />
                      </button>

                      <button
                        type="button"
                        className="subscription-actions__delete"
                        title="Delete subscription"
                        onClick={() => handleDelete(user)}
                      >
                        <i className="ri-delete-bin-line" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7}>
                  <div className="subscription-table-empty">
                    <i className="ri-inbox-line" />
                    <h3>No subscriptions found</h3>
                    <p>
                      {search
                        ? "Try searching with a different keyword."
                        : "Subscribed users will appear here."}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="subscription-table-pagination">
        <span>
          Showing{" "}
          {filteredUsers.length === 0 ? 0 : startIndex + 1}
          {" – "}
          {Math.min(
            startIndex + SUBSCRIPTION_PAGE_SIZE,
            filteredUsers.length
          )}{" "}
          of {filteredUsers.length} subscribed users
        </span>

        <div className="subscription-pagination-buttons">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            aria-label="Previous page"
          >
            <i className="ri-arrow-left-s-line" />
          </button>

          <span>
            Page {currentPage} of {Math.max(totalPages, 1)}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages || totalPages === 0}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            aria-label="Next page"
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionTable;
