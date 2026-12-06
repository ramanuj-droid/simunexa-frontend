
"use client";

import { Search, Wrench } from "lucide-react";
import "./ToolsHeader.scss";

interface ToolsHeaderProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

export default function ToolsHeader({
  searchQuery,
  setSearchQuery,
}: ToolsHeaderProps) {
  return (
    <section className="tools-header">
      <div className="tools-header__info">
        <div className="tools-header__icon">
          <Wrench size={25} strokeWidth={1.9} />
        </div>

        <div className="tools-header__text">
          <h1>Engineering Tools</h1>
          <p>
            Calculate, convert, visualize and solve engineering problems
            with powerful interactive tools.
          </p>
        </div>
      </div>

      <div className="tools-header__search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search tools (e.g. Calculator, Graph Plotter...)"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          aria-label="Search engineering tools"
        />
      </div>
    </section>
  );
}
