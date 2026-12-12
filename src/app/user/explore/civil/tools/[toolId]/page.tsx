
import { notFound } from "next/navigation";
import { Suspense } from "react";

import UserHeader from "../../../../components/UserHeader";
import UserSidebar from "../../../../components/UserSidebar";

import ToolWorkspace from "../components/ToolWorkspace";

import BeamLoadCalculator from "../machine/BeamLoadCalculator";
import ColumnLoadCalculator from "../machine/ColumnLoadCalculator";
import MomentOfInertiaCalculator from "../machine/MomentOfInertiaCalculator";
import StressStrainCalculator from "../machine/StressStrainCalculator";

import { toolRegistry } from "../constants/toolRegistry";

import "./civil.scss";

export const instant = false;

interface DynamicToolPageProps {
  params: Promise<{
    toolId: string;
  }>;
}

export default async function DynamicToolPage({
  params,
}: DynamicToolPageProps) {
  const { toolId } = await params;

  const tool = toolRegistry[toolId];

  if (!tool) {
    notFound();
  }

  return (
    <div className="dynamic-tool-page">
      <UserHeader />

      <div className="dynamic-tool-page__layout">
        <Suspense
          fallback={
            <aside className="dynamic-tool-page__sidebar-loading" />
          }
        >
          <UserSidebar />
        </Suspense>

        <main className="dynamic-tool-page__main">
          <div className="dynamic-tool-page__content">
            <ToolWorkspace
              title={tool.name}
              description={tool.description}
              category={tool.category}
              type={tool.type}
            >
              {toolId === "beam-load-calculator" ? (
                <BeamLoadCalculator />
              ) : toolId === "column-load-calculator" ? (
                <ColumnLoadCalculator />
              ) : toolId === "moment-of-inertia-calculator" ? (
                <MomentOfInertiaCalculator />
              ) : toolId === "stress-strain-calculator" ? (
                <StressStrainCalculator />
              ) : (
                <div className="dynamic-tool-page__placeholder">
                  <h2>Tool workspace</h2>
                  <p>
                    The computational interface for {tool.name} will
                    be implemented here.
                  </p>
                </div>
              )}
            </ToolWorkspace>
          </div>
        </main>
      </div>
    </div>
  );
}
