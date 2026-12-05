
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  GraduationCap,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  DEGREE_ITEMS_PER_PAGE,
  DEGREE_LEVELS,
  Degree,
} from "../constants/degree";

import "./DegreeTable.scss";

interface DegreeTableProps {
  degrees?: Degree[];
  onAdd: () => void;
  onEdit: (degree: Degree) => void;
  onDelete: (id: string) => void;
}

export default function DegreeTable({
  degrees = [],
  onAdd,
  onEdit,
  onDelete,
}: DegreeTableProps) {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredDegrees = useMemo(() => {
    return degrees
      .filter((degree) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
          degree.name.toLowerCase().includes(searchValue) ||
          degree.code.toLowerCase().includes(searchValue);

        const matchesLevel =
          levelFilter === "ALL" || degree.level === levelFilter;

        const matchesStatus =
          statusFilter === "ALL" ||
          (statusFilter === "ACTIVE" && degree.isActive) ||
          (statusFilter === "INACTIVE" && !degree.isActive);

        return matchesSearch && matchesLevel && matchesStatus;
      })
      .sort((a, b) => {
        const comparison = a.name.localeCompare(b.name);
        return sortOrder === "asc" ? comparison : -comparison;
      });
  }, [degrees, search, levelFilter, statusFilter, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDegrees.length / DEGREE_ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedDegrees = filteredDegrees.slice(
    (safePage - 1) * DEGREE_ITEMS_PER_PAGE,
    safePage * DEGREE_ITEMS_PER_PAGE
  );

  const activeCount = degrees.filter((degree) => degree.isActive).length;
  const inactiveCount = degrees.length - activeCount;

  const handleDelete = (degree: Degree) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${degree.name}"?`
    );

    if (confirmed) onDelete(degree.id);
  };

  return (
    <section className="degree-management">
      <div className="degree-management__heading">
        <div>
          <h2>Degree Management</h2>
          <p>Manage degree programmes and their academic levels.</p>
        </div>

        <button className="degree-add-btn" onClick={onAdd}>
          <Plus size={17} />
          Add Degree
        </button>
      </div>

      <div className="degree-kpi-grid">
        <div className="degree-kpi-card">
          <div className="degree-kpi-card__icon">
            <GraduationCap size={20} />
          </div>
          <div>
            <span>Total Degrees</span>
            <strong>{degrees.length}</strong>
          </div>
        </div>

        <div className="degree-kpi-card">
          <div className="degree-kpi-card__icon degree-kpi-card__icon--active">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span>Active Degrees</span>
            <strong>{activeCount}</strong>
          </div>
        </div>

        <div className="degree-kpi-card">
          <div className="degree-kpi-card__icon degree-kpi-card__icon--inactive">
            <XCircle size={20} />
          </div>
          <div>
            <span>Inactive Degrees</span>
            <strong>{inactiveCount}</strong>
          </div>
        </div>
      </div>

      <div className="degree-table-card">
        <div className="degree-table-toolbar">
          <div className="degree-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search degree name or code..."
            />
          </div>

          <div className="degree-filters">
            <select
              value={levelFilter}
              onChange={(event) => {
                setLevelFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Levels</option>
              {DEGREE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>

            <select
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as "asc" | "desc")
              }
            >
              <option value="asc">A - Z</option>
              <option value="desc">Z - A</option>
            </select>
          </div>
        </div>

        <div className="degree-table-scroll">
          <table className="degree-table">
            <thead>
              <tr>
                <th>Degree</th>
                <th>Code</th>
                <th>Level</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedDegrees.length > 0 ? (
                paginatedDegrees.map((degree) => (
                  <tr key={degree.id}>
                    <td>
                      <div className="degree-name-cell">
                        <div className="degree-name-cell__icon">
                          <GraduationCap size={17} />
                        </div>
                        <div>
                          <strong>{degree.name}</strong>
                          <span>{degree.description || "No description"}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="degree-code">{degree.code}</span>
                    </td>

                    <td>
                      <span className="degree-level">{degree.level}</span>
                    </td>

                    <td>{degree.duration} years</td>

                    <td>
                      <span
                        className={`degree-status ${
                          degree.isActive ? "is-active" : "is-inactive"
                        }`}
                      >
                        {degree.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <div className="degree-actions">
                        <button
                          type="button"
                          onClick={() => onEdit(degree)}
                          aria-label={`Edit ${degree.name}`}
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="degree-actions__delete"
                          onClick={() => handleDelete(degree)}
                          aria-label={`Delete ${degree.name}`}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="degree-empty">
                    No degrees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="degree-table-pagination">
          <span>
            Showing{" "}
            {filteredDegrees.length === 0
              ? 0
              : (safePage - 1) * DEGREE_ITEMS_PER_PAGE + 1}
            {" - "}
            {Math.min(
              safePage * DEGREE_ITEMS_PER_PAGE,
              filteredDegrees.length
            )}{" "}
            of {filteredDegrees.length} degrees
          </span>

          <div>
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              {safePage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
