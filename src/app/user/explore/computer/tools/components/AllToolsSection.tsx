
import Link from "next/link";
import {
  ArrowUpRight,
  Binary,
  Calculator,
  Repeat,
  Table,
  GitBranch,
  Grid3X3,
  CircuitBoard,
  ChartNoAxesCombined,
  Search,
  Network,
  Layers,
  List,
  Cpu,
  MemoryStick,
  HardDrive,
  Database,
  Sigma,
  ChartColumn,
  Activity,
  ShieldCheck,
  Code2,
  Zap,
  Settings,
} from "lucide-react";

import {
  cseTools,
  toolCategories,
  type CSETool,
  type ToolCategory,
} from "../constants/tools";

import "./AllToolsSection.scss";

interface AllToolsSectionProps {
  tools?: CSETool[];
}

const toolIcons: Record<string, React.ElementType> = {
  binary: Binary,
  calculator: Calculator,
  repeat: Repeat,
  table: Table,
  "git-branch": GitBranch,
  "grid-3x3": Grid3X3,
  "circuit-board": CircuitBoard,
  "chart-no-axes-combined": ChartNoAxesCombined,
  search: Search,
  network: Network,
  layers: Layers,
  list: List,
  cpu: Cpu,
  "memory-stick": MemoryStick,
  "hard-drive": HardDrive,
  database: Database,
  sigma: Sigma,
  "chart-column": ChartColumn,
  activity: Activity,
  "shield-check": ShieldCheck,
  code: Code2,
  zap: Zap,
  settings: Settings,
};

export default function AllToolsSection({
  tools = cseTools,
}: AllToolsSectionProps) {
  const categories = toolCategories.filter(
    (category) => category.id !== "All Tools"
  );

  return (
    <section className="all-cse-tools">
      {categories.map((category) => {
        const categoryTools = tools.filter(
          (tool) => tool.category === category.id
        );

        if (categoryTools.length === 0) return null;

        return (
          <div
            className="all-cse-tools__category"
            key={category.id}
          >
            <div className="all-cse-tools__heading">
              <div className="all-cse-tools__heading-icon">
                {category.id === "Number Systems" && <Binary size={23} />}
                {category.id === "Digital Logic" && <CircuitBoard size={23} />}
                {category.id === "Algorithms" && <Network size={23} />}
                {category.id === "Operating Systems" && <Cpu size={23} />}
                {category.id === "Mathematics" && <Calculator size={23} />}
                {category.id === "Others" && <Code2 size={23} />}
              </div>

              <div className="all-cse-tools__heading-content">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>

              <span className="all-cse-tools__category-count">
                {categoryTools.length} Tools
              </span>
            </div>

            <div className="all-cse-tools__grid">
              {categoryTools.map((tool) => {
                const Icon = toolIcons[tool.icon] || Code2;

                return (
                  <article
                    className="cse-tool-card"
                    key={tool.id}
                  >
                    <div className="cse-tool-card__top">
                      <div className="cse-tool-card__icon">
                        <Icon size={25} strokeWidth={1.9} />
                      </div>

                      <span
                        className={`cse-tool-card__difficulty cse-tool-card__difficulty--${tool.difficulty.toLowerCase()}`}
                      >
                        {tool.difficulty}
                      </span>
                    </div>

                    <div className="cse-tool-card__content">
                      <h3>{tool.name}</h3>

                      <p>{tool.description}</p>
                    </div>

                    <div className="cse-tool-card__footer">
                      <span>{tool.category}</span>

                      <Link
                        href={tool.route}
                        className="cse-tool-card__link"
                      >
                        Open Tool
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        );
      })}

      {tools.length === 0 && (
        <div className="all-cse-tools__empty">
          <div className="all-cse-tools__empty-icon">
            <Search size={30} />
          </div>

          <h3>No tools found</h3>

          <p>
            We couldn't find any tools matching your search.
            Try another keyword or select a different category.
          </p>
        </div>
      )}
    </section>
  );
}
