
"use client";

import { useMemo, useState } from "react";

import UserHeader from "../../../components/UserHeader";
import UserSidebar from "../../../components/UserSidebar";

import ToolsHeader from "./components/ToolsHeader";
import ToolsSearchFilter from "./components/ToolsSearchFilter";
import AllToolsSection from "./components/AllToolsSection";

import {
  electronicsTools,
  type ElectronicsToolCategory,
} from "./constants/tools";

import "./tools.scss";

export default function ElectronicsToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const [activeCategory, setActiveCategory] = useState<
    ElectronicsToolCategory | "All Tools"
  >("All Tools");

  const filteredTools = useMemo(() => {
    let result = electronicsTools;

    // Category filtering
    if (activeCategory !== "All Tools") {
      result = result.filter(
        (tool) => tool.category === activeCategory
      );
    }

    // Search filtering
    const query = searchQuery.trim().toLowerCase();

    if (query) {
      result = result.filter((tool) => {
        const searchableContent = [
          tool.name,
          tool.description,
          tool.category,
          tool.difficulty,
          ...tool.keywords,
        ]
          .join(" ")
          .toLowerCase();

        return searchableContent.includes(query);
      });
    }

    return result;
  }, [searchQuery, activeCategory]);

  return (
    <div className="electronics-tools-page">
      <UserHeader />

      <div className="electronics-tools-page__layout">
        <UserSidebar />

        <main className="electronics-tools-page__main">
          <div className="electronics-tools-page__content">
            <ToolsHeader />

            <ToolsSearchFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              totalTools={filteredTools.length}
            />

            <AllToolsSection tools={filteredTools} />

            <footer className="electronics-tools-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>

              <span>
                Electronics engineering tools built for learning and experimentation.
              </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
