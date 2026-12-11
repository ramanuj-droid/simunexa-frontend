import { notFound } from "next/navigation";
import { Suspense } from "react";

import UserHeader from "../../../../components/UserHeader";
import UserSidebar from "../../../../components/UserSidebar";

import ToolWorkspace from "../components/ToolWorkspace";
import { electricalToolRegistry } from "../constants/toolRegistry";

import OhmsLawCalculator from "../machine/OhmsLawCalculator";
import SeriesParallelCircuitCalculator from "../machine/SeriesParallelCircuitCalculator";
import KirchhoffLawSolver from "../machine/KirchhoffLawSolver";
import RCRLCircuitCalculator from "../machine/RCRLCircuitCalculator";

import "./electrical.scss";

export const instant = false;

interface ElectricalToolPageProps { params: Promise<{   toolId: string; }>;}

function ToolPlaceholder({ title,}: {
  title: string;
}) {
  return (
    <div className="electrical-tool-placeholder">
      <div className="electrical-tool-placeholder__icon">
        <span>⚡</span>
      </div>
      <h2>{title}</h2>
      <p>
        This electrical engineering tool is currently under development.
        Its calculation engine and interactive workspace will be
        available soon.
      </p>
      <span className="electrical-tool-placeholder__status">
        Development in progress
      </span>
    </div>
  );
}

export default async function ElectricalDynamicToolPage({ params,}: ElectricalToolPageProps) {
  const { toolId } = await params;
  const tool = electricalToolRegistry[toolId];

  if (!tool) { notFound(); }

  const renderTool = () => {
    switch (toolId) {
      case "ohms-law-calculator":
        return <OhmsLawCalculator />;

      case "series-parallel-circuit-calculator":
        return <SeriesParallelCircuitCalculator />;

      case "kirchhoff-law-solver":
        return <KirchhoffLawSolver />;

      case "rc-rl-circuit-calculator":
        return <RCRLCircuitCalculator />;    

      default:
        return <ToolPlaceholder title={tool.name} />;
    }
  };

  return (
    <div className="electrical-dynamic-page">
      <UserHeader />
      <div className="electrical-dynamic-page__layout">
        <Suspense fallback={<div className="sidebar-loading" />}>
          <UserSidebar />
        </Suspense>
        <main className="electrical-dynamic-page__main">
          <div className="electrical-dynamic-page__content">
            <ToolWorkspace
              title={tool.name}
              description={tool.description}
              category={tool.category}
              type={tool.type}
            >
              {renderTool()}
            </ToolWorkspace>
          </div>
        </main>
      </div>
    </div>
  );
}