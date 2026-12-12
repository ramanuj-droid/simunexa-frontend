
import { notFound } from "next/navigation";
import { Suspense } from "react";

import UserHeader from "../../../../components/UserHeader";
import UserSidebar from "../../../../components/UserSidebar";

import ToolWorkspace from "../components/ToolWorkspace";

// Implemented machine
import ResistorColorCodeCalculator from "../machine/ResistorColorCodeCalculator";
import ZenerDiodeRegulatorCalculator from "../machine/ZenerDiodeRegulatorCalculator";
import TransistorBiasingCalculator from "../machine/TransistorBiasingCalculator";
import BJTOperatingPointCalculator from "../machine/BJTOperatingPointCalculator";

import { electronicsToolRegistry } from "../constants/toolRegistry";

import "./electronics.scss";

export const instant = false;

interface ElectronicsToolPageProps {
  params: Promise<{
    toolId: string;
  }>;
}

export default async function ElectronicsDynamicToolPage({
  params,
}: ElectronicsToolPageProps) {
  const { toolId } = await params;

  const tool = electronicsToolRegistry[toolId];

  if (!tool) {
    notFound();
  }

  const renderTool = () => {
    switch (toolId) {
      case "resistor-color-code":
        return <ResistorColorCodeCalculator />;

      case "zener-diode-regulator-calculator":
        return <ZenerDiodeRegulatorCalculator />;

      case "transistor-biasing-calculator":
        return <TransistorBiasingCalculator />;

       case "bjt-operating-point-calculator":
         return <BJTOperatingPointCalculator />;
     
      default:
        return (
          <div className="electronics-dynamic-page__placeholder">
            <h2>Tool workspace</h2>
            <p>
              The computational interface for {tool.name} will be
              implemented here.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="electronics-dynamic-page">
      <UserHeader />

      <div className="electronics-dynamic-page__layout">
        <Suspense
          fallback={
            <aside className="electronics-dynamic-page__sidebar-loading" />
          }
        >
          <UserSidebar />
        </Suspense>

        <main className="electronics-dynamic-page__main">
          <div className="electronics-dynamic-page__content">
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
