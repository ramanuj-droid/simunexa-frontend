
"use client";

import { useMemo, useState } from "react";
import "./UserSupportTable.scss";
import { SupportStatus } from "./GuestSupportTable";

export interface UserSupport {
  id: string;
  userId: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: SupportStatus;
  createdAt: string;
}

interface UserSupportTableProps {
  requests: UserSupport[];
  onView: (request: UserSupport) => void;
  onUpdateStatus: (id: string, status: SupportStatus) => void;
  onDelete: (id: string) => void;
}

const ITEMS_PER_PAGE = 5;

const UserSupportTable = ({
  requests,
  onView,
  onUpdateStatus,
  onDelete,
}: UserSupportTableProps) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredRequests = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return requests;

    return requests.filter((request) =>
      [
        request.name,
        request.email,
        request.userId,
        request.subject,
      ].some((value) => value.toLowerCase().includes(query))
    );
  }, [requests, search]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRequests.length / ITEMS_PER_PAGE)
  );

  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDelete = (request: UserSupport) => {
    if (
      window.confirm(
        `Delete the support request from ${request.name}?`
      )
    ) {
      onDelete(request.id);
    }
  };

  const getStatusClass = (status: SupportStatus) => {
    switch (status) {
      case "Resolved":
        return "resolved";
      case "Not Resolved":
        return "not-resolved";
      default:
        return "pending";
    }
  };

  return (
    <div className="user-support-table">
      <div className="user-support-table__header">
        <div>
          <h3>User Support Requests</h3>
          <p>Manage support requests submitted by registered users.</p>
        </div>

        <span className="user-support-table__count">
          {filteredRequests.length} Requests
        </span>
      </div>

      {/* SEARCH */}
      <div className="user-support-table__toolbar">
        <div className="user-support-search">
          <i className="ri-search-line" />

          <input
            type="text"
            placeholder="Search name, email, user ID or subject..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="user-support-table__scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>User</th>
              <th>User ID</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedRequests.length > 0 ? (
              paginatedRequests.map((request, index) => (
                <tr key={request.id}>
                  <td>
                    {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                  </td>

                  <td>
                    <div className="user-support-person">
                      <strong>{request.name}</strong>
                      <span>{request.email}</span>
                    </div>
                  </td>

                  <td>
                    <span className="user-support-id">
                      {request.userId}
                    </span>
                  </td>

                  <td>
                    <span className="user-support-subject">
                      {request.subject}
                    </span>
                  </td>

                  <td>
                    <p className="user-support-message">
                      {request.message}
                    </p>
                  </td>

                  <td className="user-support-date">
                    {new Date(request.createdAt).toLocaleDateString()}
                  </td>

                  <td>
                    <select
                      className={`user-support-status ${getStatusClass(
                        request.status
                      )}`}
                      value={request.status}
                      onChange={(e) =>
                        onUpdateStatus(
                          request.id,
                          e.target.value as SupportStatus
                        )
                      }
                      aria-label={`Update status for ${request.name}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Not Resolved">Not Resolved</option>
                    </select>
                  </td>

                  <td>
                    <div className="user-support-actions">
                      <button
                        type="button"
                        className="view"
                        title="View request"
                        aria-label="View request"
                        onClick={() => onView(request)}
                      >
                        <i className="ri-eye-line" />
                      </button>

                      <button
                        type="button"
                        className="delete"
                        title="Delete request"
                        aria-label="Delete request"
                        onClick={() => handleDelete(request)}
                      >
                        <i className="ri-delete-bin-line" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8}>
                  <div className="user-support-empty">
                    <i className="ri-inbox-line" />
                    <h4>No support requests found</h4>
                    <p>User support requests will appear here.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="user-support-table__footer">
        <p>
          Showing{" "}
          <strong>
            {filteredRequests.length === 0
              ? 0
              : (currentPage - 1) * ITEMS_PER_PAGE + 1}
            {"–"}
            {Math.min(
              currentPage * ITEMS_PER_PAGE,
              filteredRequests.length
            )}
          </strong>{" "}
          of <strong>{filteredRequests.length}</strong> requests
        </p>

        <div className="user-support-pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
            aria-label="Previous page"
          >
            <i className="ri-arrow-left-s-line" />
          </button>

          <span>
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
            aria-label="Next page"
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserSupportTable;
