
"use client";

import { Search, X } from "lucide-react";

import {
  electricalToolCategories,
  type ElectricalToolCategory,
} from "../constants/tools";

import "./ToolsSearchFilter.scss";

interface ToolsSearchFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: ElectricalToolCategory | "All Tools";
  onCategoryChange: (
    category: ElectricalToolCategory | "All Tools"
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
    <section className="electrical-tools-filter">
      {/* Search */}

      <div className="electrical-tools-filter__top">
        <div className="electrical-tools-filter__search">
          <Search size={19} />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search electrical tools by name, category, or functionality..."
            aria-label="Search electrical engineering tools"
          />

          {searchQuery && (
            <button
              type="button"
              className="electrical-tools-filter__clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="electrical-tools-filter__count">
          <strong>{totalTools}</strong>
          <span>
            {totalTools === 1 ? "Tool Found" : "Tools Found"}
          </span>
        </div>
      </div>

      {/* Category Filters */}

      <div className="electrical-tools-filter__categories">
        <span className="electrical-tools-filter__label">
          Browse by Category
        </span>

        <div className="electrical-tools-filter__buttons">
          {electricalToolCategories.map((category) => {
            const isActive = activeCategory === category.id;

            const count =
              category.id === "All Tools"
                ? totalTools
                : category.toolCount;

            return (
              <button
                key={category.id}
                type="button"
                className={`electrical-tools-filter__button ${
                  isActive ? "is-active" : ""
                }`}
                onClick={() => onCategoryChange(category.id)}
                aria-pressed={isActive}
              >
                <span>{category.name}</span>

                <span className="electrical-tools-filter__button-count">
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
