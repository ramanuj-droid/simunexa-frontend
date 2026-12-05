
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  GitBranch,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
} from "lucide-react";

import {
  INITIAL_BRANCHES,
  BRANCH_ITEMS_PER_PAGE,
  type Branch,
} from "../constants/branch";

import "./BranchTable.scss";

interface BranchTableProps {
  branches?: Branch[];
  onAdd: () => void;
  onEdit: (branch: Branch) => void;
  onDelete: (id: string) => void;
}

export default function BranchTable({
  branches = INITIAL_BRANCHES,
  onAdd,
  onEdit,
  onDelete,
}: BranchTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<"az" | "za">("az");

  const filteredBranches = useMemo(() => {
    let result = [...branches];

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(
        (branch) =>
          branch.name.toLowerCase().includes(term) ||
          branch.code.toLowerCase().includes(term) ||
          branch.description.toLowerCase().includes(term)
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((branch) =>
        statusFilter === "Active"
          ? branch.isActive
          : !branch.isActive
      );
    }

    result.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === "az" ? comparison : -comparison;
    });

    return result;
  }, [branches, search, statusFilter, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBranches.length / BRANCH_ITEMS_PER_PAGE)
  );

  const paginatedBranches = filteredBranches.slice(
    (currentPage - 1) * BRANCH_ITEMS_PER_PAGE,
    currentPage * BRANCH_ITEMS_PER_PAGE
  );

  const activeCount = branches.filter(
    (branch) => branch.isActive
  ).length;

  const inactiveCount = branches.length - activeCount;

  const handleDelete = (branch: Branch) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${branch.name}"?`
    );

    if (confirmed) {
      onDelete(branch.id);
    }
  };

  return (
    <div className="branch-table">
      {/* KPI SECTION */}
      <div className="branch-table__stats">
        <div className="branch-table__stat-card">
          <div className="branch-table__stat-icon orange">
            <GitBranch size={20} />
          </div>
          <div>
            <p>Total Branches</p>
            <h3>{branches.length}</h3>
          </div>
        </div>

        <div className="branch-table__stat-card">
          <div className="branch-table__stat-icon green">
            <GitBranch size={20} />
          </div>
          <div>
            <p>Active Branches</p>
            <h3>{activeCount}</h3>
          </div>
        </div>

        <div className="branch-table__stat-card">
          <div className="branch-table__stat-icon red">
            <GitBranch size={20} />
          </div>
          <div>
            <p>Inactive Branches</p>
            <h3>{inactiveCount}</h3>
          </div>
        </div>
      </div>

      <div className="branch-table__container">
        {/* HEADER */}
        <div className="branch-table__header">
          <div>
            <h2>Engineering Branches</h2>
            <p>
              Manage engineering disciplines available on SimuNexa.
            </p>
          </div>

          <button
            type="button"
            className="branch-table__add-btn"
            onClick={onAdd}
          >
            <Plus size={17} />
            Add Branch
          </button>
        </div>

        {/* FILTERS */}
        <div className="branch-table__filters">
          <div className="branch-table__search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search branches or codes..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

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
            className="branch-table__sort-btn"
            onClick={() =>
              setSortOrder((prev) => (prev === "az" ? "za" : "az"))
            }
          >
            <ArrowUpDown size={16} />
            {sortOrder === "az" ? "A-Z" : "Z-A"}
          </button>
        </div>

        {/* TABLE */}
        <div className="branch-table__responsive">
          <table>
            <thead>
              <tr>
                <th>Branch Name</th>
                <th>Branch Code</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedBranches.length > 0 ? (
                paginatedBranches.map((branch) => (
                  <tr key={branch.id}>
                    <td>
                      <div className="branch-table__name">
                        <div className="branch-table__branch-icon">
                          <GitBranch size={16} />
                        </div>
                        <span>{branch.name}</span>
                      </div>
                    </td>

                    <td>
                      <span className="branch-table__code">
                        {branch.code}
                      </span>
                    </td>

                    <td className="branch-table__description">
                      {branch.description || "—"}
                    </td>

                    <td>
                      <span
                        className={`branch-table__status ${
                          branch.isActive ? "active" : "inactive"
                        }`}
                      >
                        <span />
                        {branch.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <div className="branch-table__actions">
                        <button
                          type="button"
                          className="edit"
                          title="Edit branch"
                          onClick={() => onEdit(branch)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="delete"
                          title="Delete branch"
                          onClick={() => handleDelete(branch)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5}>
                    <div className="branch-table__empty">
                      <GitBranch size={30} />
                      <h3>No branches found</h3>
                      <p>
                        Change your search or filters, or add a new
                        engineering branch.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="branch-table__pagination">
          <p>
            Showing{" "}
            {filteredBranches.length === 0
              ? 0
              : (currentPage - 1) * BRANCH_ITEMS_PER_PAGE + 1}
            {" - "}
            {Math.min(
              currentPage * BRANCH_ITEMS_PER_PAGE,
              filteredBranches.length
            )}{" "}
            of {filteredBranches.length} branches
          </p>

          <div className="branch-table__pagination-controls">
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
