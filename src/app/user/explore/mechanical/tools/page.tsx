"use client";

import { useMemo, useState } from "react";

import UserHeader from "../../../components/UserHeader";
import UserSidebar from "../../../components/UserSidebar";

import ToolsHeader from "./components/ToolsHeader";
import ToolsSearchFilter from "./components/ToolsSearchFilter";
import AllToolsSection from "./components/AllToolsSection";
import { mechanicalTools, type MechanicalToolCategory,} from "./constants/tools";

import "./tools.scss";

export default function MechanicalToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const [activeCategory, setActiveCategory] = useState<
    MechanicalToolCategory | "All Tools"
  >("All Tools");

  const filteredTools = useMemo(() => {
    let result = mechanicalTools;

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
    <div className="mechanical-tools-page">
      <UserHeader />

      <div className="mechanical-tools-page__layout">
        <UserSidebar />

        <main className="mechanical-tools-page__main">
          <div className="mechanical-tools-page__content">
            <ToolsHeader />

            <ToolsSearchFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              totalTools={filteredTools.length}
            />

            <AllToolsSection tools={filteredTools} />
            <footer className="mechanical-tools-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>
                Engineering tools built for learning and experimentation.
              </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}