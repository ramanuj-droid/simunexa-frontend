
"use client";

import { useMemo, useState } from "react";
import {
  List,
  Filter,
  Eye,
  X,
  CalendarDays,
  Tag,
  Flag,
} from "lucide-react";

import {
  supportTickets,
  type SupportTicket,
  type SupportStatus,
} from "../constants/support";

import "./SupportTicketTable.scss";

type StatusFilter = "All" | SupportStatus;

export default function SupportTicketTable() {
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("All");

  const [selectedTicket, setSelectedTicket] =
    useState<SupportTicket | null>(null);

  const filteredTickets = useMemo(() => {
    if (statusFilter === "All") {
      return supportTickets;
    }

    return supportTickets.filter(
      (ticket) => ticket.status === statusFilter
    );
  }, [statusFilter]);

  return (
    <section className="support-tickets">
      <div className="support-tickets__header">
        <div className="support-tickets__title">
          <List size={23} />
          <h2>My Support Requests</h2>
          <span>{filteredTickets.length}</span>
        </div>

        <div className="support-tickets__filter">
          <Filter size={16} />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as StatusFilter)
            }
            aria-label="Filter tickets by status"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="support-tickets__table-wrapper">
        <table className="support-tickets__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Ticket ID</th>
              <th>Subject</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTickets.map((ticket, index) => (
              <tr key={ticket.id}>
                <td>{index + 1}</td>

                <td className="ticket-id">
                  {ticket.ticketId}
                </td>

                <td className="ticket-subject">
                  {ticket.subject}
                </td>

                <td>{ticket.category}</td>

                <td>
                  <span
                    className={`ticket-badge ticket-badge--${ticket.priority
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {ticket.priority}
                  </span>
                </td>

                <td>
                  <span
                    className={`ticket-badge ticket-badge--${ticket.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {ticket.status}
                  </span>
                </td>

                <td className="ticket-date">
                  {ticket.lastUpdated}
                </td>

                <td>
                  <button
                    type="button"
                    className="support-tickets__view"
                    onClick={() => setSelectedTicket(ticket)}
                  >
                    <Eye size={15} />
                    View
                  </button>
                </td>
              </tr>
            ))}

            {filteredTickets.length === 0 && (
              <tr>
                <td colSpan={8}>
                  <div className="support-tickets__empty">
                    No support requests found for this status.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedTicket && (
        <div
          className="support-ticket-modal__overlay"
          onClick={() => setSelectedTicket(null)}
        >
          <div
            className="support-ticket-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="support-ticket-title"
          >
            <div className="support-ticket-modal__header">
              <div>
                <span>Ticket Details</span>
                <h3 id="support-ticket-title">
                  {selectedTicket.ticketId}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                aria-label="Close ticket details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="support-ticket-modal__body">
              <h4>{selectedTicket.subject}</h4>

              <p className="support-ticket-modal__description">
                {selectedTicket.description}
              </p>

              <div className="support-ticket-modal__meta">
                <div>
                  <Tag size={16} />
                  <span>Category</span>
                  <strong>{selectedTicket.category}</strong>
                </div>

                <div>
                  <Flag size={16} />
                  <span>Priority</span>
                  <strong>{selectedTicket.priority}</strong>
                </div>

                <div>
                  <List size={16} />
                  <span>Status</span>
                  <strong>{selectedTicket.status}</strong>
                </div>

                <div>
                  <CalendarDays size={16} />
                  <span>Created</span>
                  <strong>{selectedTicket.createdAt}</strong>
                </div>

                <div>
                  <CalendarDays size={16} />
                  <span>Last Updated</span>
                  <strong>{selectedTicket.lastUpdated}</strong>
                </div>
              </div>
            </div>

            <div className="support-ticket-modal__footer">
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
