import { notFound } from "next/navigation";
import { Suspense } from "react";

import UserHeader from "../../../../components/UserHeader";
import UserSidebar from "../../../../components/UserSidebar";

import ToolWorkspace from "../components/ToolWorkspace";

import NumberSystemConverter from "../machine/NumberSystemConverter";
import BACalculator from "../machine/BACalculator";
import ComplementCalculator from "../machine/ComplementCalculator";
import IEEE754Converter from "../machine/IEEE754Converter";
import BitwiseOperationsCalculator from "../machine/BitwiseOperationsCalculator";
import TruthTableGenerator from "../machine/TruthTableGenerator";

import { toolRegistry } from "../constants/toolRegistry";

import "./dynamic-tool-page.scss";

export const instant = false;

interface DynamicToolPageProps { params: Promise<{  toolId: string; }>;}

export default async function DynamicToolPage({ params,}: DynamicToolPageProps) {
  const { toolId } = await params;
  const tool = toolRegistry[toolId];
  if (!tool) { notFound(); }

  return (
    <div className="dynamic-tool-page">
      <UserHeader />

      <div className="dynamic-tool-page__layout">
        <Suspense fallback={ <aside className="dynamic-tool-page__sidebar-loading" /> }>
          <UserSidebar />
        </Suspense>

        <main className="dynamic-tool-page__main">
          <div className="dynamic-tool-page__content">
            <ToolWorkspace title={tool.name} description={tool.description} category={tool.category} type={tool.type}>
              {toolId === "number-system" ? ( <NumberSystemConverter /> )
              : toolId === "binary-arithmetic" ? ( <BACalculator /> )
              : toolId === "truth-table" ? ( <TruthTableGenerator /> )
              : toolId === "bitwise-calculator" ? ( <BitwiseOperationsCalculator /> )
              : toolId === "complement-calculator" ? ( <ComplementCalculator />)
              : toolId === "ieee754-converter" ? ( <IEEE754Converter />)
              : (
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