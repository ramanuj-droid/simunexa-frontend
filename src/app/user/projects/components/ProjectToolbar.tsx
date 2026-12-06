
"use client";

import { useState } from "react";
import {
  Search,
  Grid2X2,
  List,
  ArrowUpDown,
  ChevronDown,
} from "lucide-react";

import "./ProjectToolbar.scss";

export type ProjectFilter = "all" | "projects" | "files";
export type ProjectView = "grid" | "list";
export type ProjectSort = "modified" | "name" | "size";

interface ProjectToolbarProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  activeFilter: ProjectFilter;
  setActiveFilter: (value: ProjectFilter) => void;
  viewMode: ProjectView;
  setViewMode: (value: ProjectView) => void;
  sortBy: ProjectSort;
  setSortBy: (value: ProjectSort) => void;
}

export default function ProjectToolbar({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  viewMode,
  setViewMode,
  sortBy,
  setSortBy,
}: ProjectToolbarProps) {
  const [sortOpen, setSortOpen] = useState(false);

  const filters: { label: string; value: ProjectFilter }[] = [
    { label: "All Items", value: "all" },
    { label: "Projects", value: "projects" },
    { label: "Files", value: "files" },
  ];

  const sortOptions: { label: string; value: ProjectSort }[] = [
    { label: "Last Modified", value: "modified" },
    { label: "Name", value: "name" },
    { label: "File Size", value: "size" },
  ];

  const currentSort =
    sortOptions.find((option) => option.value === sortBy)?.label ??
    "Last Modified";

  return (
    <section className="project-toolbar">
      <div className="project-toolbar__main">
        <div className="project-toolbar__search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search in projects..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Search projects and files"
          />
        </div>

        <div className="project-toolbar__filters">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`project-toolbar__filter ${
                activeFilter === filter.value ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="project-toolbar__actions">
        <div className="project-toolbar__view">
          <button
            type="button"
            className={viewMode === "grid" ? "active" : ""}
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
            title="Grid view"
          >
            <Grid2X2 size={19} />
          </button>

          <button
            type="button"
            className={viewMode === "list" ? "active" : ""}
            onClick={() => setViewMode("list")}
            aria-label="List view"
            title="List view"
          >
            <List size={20} />
          </button>
        </div>

        <div className="project-toolbar__sort">
          <button
            type="button"
            className="project-toolbar__sort-trigger"
            onClick={() => setSortOpen((previous) => !previous)}
            aria-expanded={sortOpen}
          >
            <ArrowUpDown size={17} />
            <span>{currentSort}</span>
            <ChevronDown
              size={16}
              className={sortOpen ? "rotated" : ""}
            />
          </button>

          {sortOpen && (
            <div className="project-toolbar__sort-menu">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={
                    sortBy === option.value ? "selected" : ""
                  }
                  onClick={() => {
                    setSortBy(option.value);
                    setSortOpen(false);
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
