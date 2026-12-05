
"use client";

import { useMemo, useState } from "react";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";

import {
  INITIAL_SUBJECTS,
  SUBJECT_ITEMS_PER_PAGE,
  type Subject,
} from "../constants/subject";

import "./SubjectTable.scss";

interface SubjectTableProps {
  subjects?: Subject[];
  onAdd: () => void;
  onEdit: (subject: Subject) => void;
  onDelete: (id: string) => void;
}

export default function SubjectTable({
  subjects = INITIAL_SUBJECTS,
  onAdd,
  onEdit,
  onDelete,
}: SubjectTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<"az" | "za">("az");

  const availableBranches = useMemo(
    () =>
      Array.from(
        new Set(subjects.flatMap((subject) => subject.branches))
      ).sort(),
    [subjects]
  );

  const filteredSubjects = useMemo(() => {
    let result = [...subjects];

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(
        (subject) =>
          subject.name.toLowerCase().includes(term) ||
          subject.code.toLowerCase().includes(term) ||
          subject.branches.some((branch) =>
            branch.toLowerCase().includes(term)
          )
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((subject) =>
        statusFilter === "Active"
          ? subject.isActive
          : !subject.isActive
      );
    }

    if (branchFilter !== "All") {
      result = result.filter((subject) =>
        subject.branches.includes(branchFilter)
      );
    }

    result.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === "az" ? comparison : -comparison;
    });

    return result;
  }, [subjects, search, statusFilter, branchFilter, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSubjects.length / SUBJECT_ITEMS_PER_PAGE)
  );

  const paginatedSubjects = filteredSubjects.slice(
    (currentPage - 1) * SUBJECT_ITEMS_PER_PAGE,
    currentPage * SUBJECT_ITEMS_PER_PAGE
  );

  const activeCount = subjects.filter(
    (subject) => subject.isActive
  ).length;

  const inactiveCount = subjects.length - activeCount;

  const branchCount = new Set(
    subjects.flatMap((subject) => subject.branches)
  ).size;

  const handleDelete = (subject: Subject) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${subject.name}"?`
    );

    if (confirmed) {
      onDelete(subject.id);
    }
  };

  return (
    <div className="subject-table">
      {/* KPI SECTION */}
      <div className="subject-table__stats">
        <div className="subject-table__stat-card">
          <div className="subject-table__stat-icon orange">
            <BookOpen size={20} />
          </div>
          <div>
            <p>Total Subjects</p>
            <h3>{subjects.length}</h3>
          </div>
        </div>

        <div className="subject-table__stat-card">
          <div className="subject-table__stat-icon green">
            <BookOpen size={20} />
          </div>
          <div>
            <p>Active Subjects</p>
            <h3>{activeCount}</h3>
          </div>
        </div>

        <div className="subject-table__stat-card">
          <div className="subject-table__stat-icon red">
            <BookOpen size={20} />
          </div>
          <div>
            <p>Inactive Subjects</p>
            <h3>{inactiveCount}</h3>
          </div>
        </div>

        <div className="subject-table__stat-card">
          <div className="subject-table__stat-icon purple">
            <BookOpen size={20} />
          </div>
          <div>
            <p>Mapped Branches</p>
            <h3>{branchCount}</h3>
          </div>
        </div>
      </div>

      <div className="subject-table__container">
        {/* HEADER */}
        <div className="subject-table__header">
          <div>
            <h2>Engineering Subjects</h2>
            <p>
              Manage subjects and map them to engineering branches.
            </p>
          </div>

          <button
            type="button"
            className="subject-table__add-btn"
            onClick={onAdd}
          >
            <Plus size={17} />
            Add Subject
          </button>
        </div>

        {/* FILTERS */}
        <div className="subject-table__filters">
          <div className="subject-table__search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search subjects or codes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            value={branchFilter}
            onChange={(e) => {
              setBranchFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">All Branches</option>

            {availableBranches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(
                e.target.value as "All" | "Active" | "Inactive"
              );
              setCurrentPage(1);
            }}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            type="button"
            className="subject-table__sort-btn"
            onClick={() =>
              setSortOrder((prev) => (prev === "az" ? "za" : "az"))
            }
          >
            <ArrowUpDown size={16} />
            {sortOrder === "az" ? "A-Z" : "Z-A"}
          </button>
        </div>

        {/* TABLE */}
        <div className="subject-table__responsive">
          <table>
            <thead>
              <tr>
                <th>Subject Name</th>
                <th>Subject Code</th>
                <th>Branches</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedSubjects.length > 0 ? (
                paginatedSubjects.map((subject) => (
                  <tr key={subject.id}>
                    <td>
                      <div className="subject-table__name">
                        <div className="subject-table__subject-icon">
                          <BookOpen size={16} />
                        </div>
                        <span>{subject.name}</span>
                      </div>
                    </td>

                    <td>
                      <span className="subject-table__code">
                        {subject.code}
                      </span>
                    </td>

                    <td>
                      <div className="subject-table__branches">
                        {subject.branches.slice(0, 2).map((branch) => (
                          <span key={branch} title={branch}>
                            {branch}
                          </span>
                        ))}

                        {subject.branches.length > 2 && (
                          <span className="more">
                            +{subject.branches.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="subject-table__description">
                      {subject.description || "—"}
                    </td>

                    <td>
                      <span
                        className={`subject-table__status ${
                          subject.isActive ? "active" : "inactive"
                        }`}
                      >
                        <span />
                        {subject.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <div className="subject-table__actions">
                        <button
                          type="button"
                          className="edit"
                          title="Edit subject"
                          onClick={() => onEdit(subject)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="delete"
                          title="Delete subject"
                          onClick={() => handleDelete(subject)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6}>
                    <div className="subject-table__empty">
                      <BookOpen size={30} />
                      <h3>No subjects found</h3>
                      <p>
                        Change your search or filters, or add a new
                        engineering subject.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="subject-table__pagination">
          <p>
            Showing{" "}
            {filteredSubjects.length === 0
              ? 0
              : (currentPage - 1) * SUBJECT_ITEMS_PER_PAGE + 1}
            {" - "}
            {Math.min(
              currentPage * SUBJECT_ITEMS_PER_PAGE,
              filteredSubjects.length
            )}{" "}
            of {filteredSubjects.length} subjects
          </p>

          <div className="subject-table__pagination-controls">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((prev) => Math.max(1, prev - 1))
              }
            >
              <ChevronLeft size={17} />
            </button>

            <span>
              {currentPage} / {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(totalPages, prev + 1)
                )
              }
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
