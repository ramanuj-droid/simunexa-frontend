
"use client";

import { Search, X } from "lucide-react";

import {
  electronicsToolCategories,
  type ElectronicsToolCategory,
} from "../constants/tools";

import "./ToolsSearchFilter.scss";

interface ToolsSearchFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: ElectronicsToolCategory | "All Tools";
  onCategoryChange: (
    category: ElectronicsToolCategory | "All Tools"
  ) => void;
  totalTools: number;
}

export default function ToolsSearchFilter({
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  totalTools,
}: ToolsSearchFilterProps) {
  return (
    <section className="electronics-tools-filter">
      {/* Search */}
      <div className="electronics-tools-filter__top">
        <div className="electronics-tools-filter__search">
          <Search size={19} />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search electronics tools by name, category, or functionality..."
            aria-label="Search Electronics tools"
          />

          {searchQuery && (
            <button
              type="button"
              className="electronics-tools-filter__clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="electronics-tools-filter__count">
          <strong>{totalTools}</strong>
          <span>
            {totalTools === 1 ? "Tool Found" : "Tools Found"}
          </span>
        </div>
      </div>

      {/* Category Filters */}
      <div className="electronics-tools-filter__categories">
        <span className="electronics-tools-filter__label">
          Browse by Category
        </span>

        <div className="electronics-tools-filter__buttons">
          {electronicsToolCategories.map((category) => {
            const isActive = activeCategory === category.id;

            const count =
              category.id === "All Tools"
                ? totalTools
                : category.toolCount;

            return (
              <button
                key={category.id}
                type="button"
                className={`electronics-tools-filter__button ${
                  isActive ? "is-active" : ""
                }`}
                onClick={() =>
                  onCategoryChange(
                    category.id as ElectronicsToolCategory | "All Tools"
                  )
                }
                aria-pressed={isActive}
              >
                <span>{category.name}</span>

                <span className="electronics-tools-filter__button-count">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
