"use client";

import { useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, Ruler, ChevronLeft, ChevronRight, ArrowUpDown,} from "lucide-react";

import {
  INITIAL_UNITS,
  UNIT_ITEMS_PER_PAGE,
  type Unit,
  type UnitCategory,
} from "../constants/unit";

import "./UnitTable.scss";

interface UnitTableProps {
  units?: Unit[];
  onAdd: () => void;
  onEdit: (unit: Unit) => void;
  onDelete: (id: string) => void;
}

export default function UnitTable({
  units = INITIAL_UNITS,
  onAdd,
  onEdit,
  onDelete,
}: UnitTableProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "All" | UnitCategory
  >("All");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Active" | "Inactive"
  >("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<"az" | "za">("az");

  const categories = useMemo(
    () => [
      "All" as const,
      ...Array.from(
        new Set(units.map((unit) => unit.category))
      ),
    ],
    [units]
  );

  const filteredUnits = useMemo(() => {
    let result = [...units];

    if (search.trim()) {
      const searchTerm = search.toLowerCase();

      result = result.filter(
        (unit) =>
          unit.name.toLowerCase().includes(searchTerm) ||
          unit.symbol.toLowerCase().includes(searchTerm) ||
          unit.category.toLowerCase().includes(searchTerm)
      );
    }

    if (categoryFilter !== "All") {
      result = result.filter(
        (unit) => unit.category === categoryFilter
      );
    }

    if (statusFilter !== "All") {
      result = result.filter((unit) =>
        statusFilter === "Active"
          ? unit.isActive
          : !unit.isActive
      );
    }

    result.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sortOrder === "az" ? comparison : -comparison;
    });

    return result;
  }, [units, search, categoryFilter, statusFilter, sortOrder]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUnits.length / UNIT_ITEMS_PER_PAGE)
  );

  const paginatedUnits = filteredUnits.slice(
    (currentPage - 1) * UNIT_ITEMS_PER_PAGE,
    currentPage * UNIT_ITEMS_PER_PAGE
  );

  const activeCount = units.filter((unit) => unit.isActive).length;
  const inactiveCount = units.length - activeCount;
  const categoryCount = new Set(
    units.map((unit) => unit.category)
  ).size;

  const handleDelete = (unit: Unit) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${unit.name}"?`
    );

    if (confirmed) {
      onDelete(unit.id);
    }
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  return (
    <div className="unit-table">
      {/* KPI SECTION */}
      <div className="unit-table__stats">
        <div className="unit-table__stat-card">
          <div className="unit-table__stat-icon orange">
            <Ruler size={20} />
          </div>
          <div>
            <p>Total Units</p>
            <h3>{units.length}</h3>
          </div>
        </div>

        <div className="unit-table__stat-card">
          <div className="unit-table__stat-icon green">
            <Ruler size={20} />
          </div>
          <div>
            <p>Active Units</p>
            <h3>{activeCount}</h3>
          </div>
        </div>

        <div className="unit-table__stat-card">
          <div className="unit-table__stat-icon red">
            <Ruler size={20} />
          </div>
          <div>
            <p>Inactive Units</p>
            <h3>{inactiveCount}</h3>
          </div>
        </div>

        <div className="unit-table__stat-card">
          <div className="unit-table__stat-icon purple">
            <Ruler size={20} />
          </div>
          <div>
            <p>Categories</p>
            <h3>{categoryCount}</h3>
          </div>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div className="unit-table__container">
        <div className="unit-table__header">
          <div>
            <h2>Units & Measurements</h2>
            <p>Manage engineering measurement units and symbols.</p>
          </div>

          <button
            type="button"
            className="unit-table__add-btn"
            onClick={onAdd}
          >
            <Plus size={17} />
            Add Unit
          </button>
        </div>

        {/* FILTERS */}
        <div className="unit-table__filters">
          <div className="unit-table__search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search units, symbols..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(
                e.target.value as "All" | UnitCategory
              );
              setCurrentPage(1);
            }}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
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
            className="unit-table__sort-btn"
            onClick={() =>
              setSortOrder((prev) =>
                prev === "az" ? "za" : "az"
              )
            }
            title="Sort by unit name"
          >
            <ArrowUpDown size={16} />
            {sortOrder === "az" ? "A-Z" : "Z-A"}
          </button>
        </div>

        {/* TABLE */}
        <div className="unit-table__responsive">
          <table>
            <thead>
              <tr>
                <th>Unit Name</th>
                <th>Symbol</th>
                <th>Category</th>
                <th>Description</th>
                <th>Status</th>
                <th className="actions-heading">Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedUnits.length > 0 ? (
                paginatedUnits.map((unit) => (
                  <tr key={unit.id}>
                    <td>
                      <div className="unit-table__name">
                        <div className="unit-table__unit-icon">
                          <Ruler size={16} />
                        </div>
                        <span>{unit.name}</span>
                      </div>
                    </td>

                    <td>
                      <span className="unit-table__symbol">
                        {unit.symbol}
                      </span>
                    </td>

                    <td>
                      <span className="unit-table__category">
                        {unit.category}
                      </span>
                    </td>

                    <td className="unit-table__description">
                      {unit.description || "—"}
                    </td>

                    <td>
                      <span
                        className={`unit-table__status ${
                          unit.isActive ? "active" : "inactive"
                        }`}
                      >
                        <span />
                        {unit.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <div className="unit-table__actions">
                        <button
                          type="button"
                          className="edit"
                          title="Edit unit"
                          onClick={() => onEdit(unit)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          className="delete"
                          title="Delete unit"
                          onClick={() => handleDelete(unit)}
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
                    <div className="unit-table__empty">
                      <Ruler size={30} />
                      <h3>No units found</h3>
                      <p>
                        Try changing your search or filters, or add a
                        new measurement unit.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="unit-table__pagination">
          <p>
            Showing{" "}
            {filteredUnits.length === 0
              ? 0
              : (currentPage - 1) * UNIT_ITEMS_PER_PAGE + 1}
            {" - "}
            {Math.min(
              currentPage * UNIT_ITEMS_PER_PAGE,
              filteredUnits.length
            )}{" "}
            of {filteredUnits.length} units
          </p>

          <div className="unit-table__pagination-controls">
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