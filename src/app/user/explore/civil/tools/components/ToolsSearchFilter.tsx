
"use client";

import { Search, X } from "lucide-react";
import {
  civilToolCategories,
  type CivilToolCategory,
} from "../constants/tools";

import "./ToolsSearchFilter.scss";

interface ToolsSearchFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeCategory: CivilToolCategory | "All Tools";
  onCategoryChange: (category: CivilToolCategory | "All Tools") => void;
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
    <section className="civil-tools-filter">
      {/* Search */}
      <div className="civil-tools-filter__top">
        <div className="civil-tools-filter__search">
          <Search size={19} />

          <input
            type="text"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tools by name, category, or functionality..."
            aria-label="Search Civil Engineering tools"
          />

          {searchQuery && (
            <button
              type="button"
              className="civil-tools-filter__clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="civil-tools-filter__count">
          <strong>{totalTools}</strong>
          <span>{totalTools === 1 ? "Tool Found" : "Tools Found"}</span>
        </div>
      </div>

      {/* Category Filters */}
      <div className="civil-tools-filter__categories">
        <span className="civil-tools-filter__label">
          Browse by Category
        </span>

        <div className="civil-tools-filter__buttons">
          {civilToolCategories.map((category) => {
            const isActive = activeCategory === category.id;

            const count =
              category.id === "All Tools"
                ? totalTools
                : category.toolCount;

            return (
              <button
                key={category.id}
                type="button"
                className={`civil-tools-filter__button ${
                  isActive ? "is-active" : ""
                }`}
                onClick={() =>
                  onCategoryChange(
                    category.id as CivilToolCategory | "All Tools"
                  )
                }
                aria-pressed={isActive}
              >
                <span>{category.name}</span>

                <span className="civil-tools-filter__button-count">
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
