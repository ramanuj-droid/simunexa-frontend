import { notFound } from "next/navigation";
import { Suspense } from "react";

import UserHeader from "../../../../components/UserHeader";
import UserSidebar from "../../../../components/UserSidebar";

import ToolWorkspace from "../components/ToolWorkspace";
import { mechanicalToolRegistry } from "../constants/toolRegistry";

import StressStrainCalculator from "../machine/StressStrainCalculator";
import BeamDeflectionCalculator from "../machine/BeamDeflectionCalculator";
import GearRatioCalculator from "../machine/GearRatioCalculator";
import EngineeringDrawingHelper from "../machine/EngineeringDrawingHelper";
import ThermodynamicsCalculator from "../machine/ThermodynamicsCalculator";

import "./mechanical.scss";

export const instant = false;

interface MechanicalToolPageProps {
  params: Promise<{
    toolId: string;
  }>;
}

function ToolPlaceholder({
  title,
}: {
  title: string;
}) {
  return (
    <div className="mechanical-tool-placeholder">
      <div className="mechanical-tool-placeholder__icon">
        <span>⚙</span>
      </div>

      <h2>{title}</h2>

      <p>
        This engineering tool is currently under development.
        Its calculation engine and interactive workspace will
        be available soon.
      </p>

      <span className="mechanical-tool-placeholder__status">
        Development in progress
      </span>
    </div>
  );
}

export default async function MechanicalDynamicToolPage({
  params,
}: MechanicalToolPageProps) {
  const { toolId } = await params;

  const tool = mechanicalToolRegistry[toolId];

  if (!tool) {
    notFound();
  }

  const renderTool = () => {
    switch (toolId) {
      case "stress-strain-calculator":
        return <StressStrainCalculator />;
      case "beam-deflection-calculator":
        return <BeamDeflectionCalculator />;
      case "gear-ratio-calculator":
         return <GearRatioCalculator />;
      case "engineering-drawing-helper":
         return <EngineeringDrawingHelper />;
      case "thermodynamics-calculator":
         return <ThermodynamicsCalculator />;
      default:
        return <ToolPlaceholder title={tool.name} />;
    }
  };

  return (
    <div className="mechanical-dynamic-page">
      <UserHeader />

      <div className="mechanical-dynamic-page__layout">
        <Suspense fallback={<div className="sidebar-loading" />}>
          <UserSidebar />
        </Suspense>

        <main className="mechanical-dynamic-page__main">
          <div className="mechanical-dynamic-page__content">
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