
import { civilTools } from "./tools";

export type WorkspaceType =
  | "calculator"
  | "visualizer"
  | "simulator";

export interface ToolRegistryEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  type: WorkspaceType;
}

// ================= TOOL TYPE CLASSIFICATION =================

const visualizerTools: string[] = [];

const simulatorTools: string[] = [];

const calculatorTools: string[] = civilTools.map(
  (tool) => tool.name
);

// ================= WORKSPACE TYPE =================

const getWorkspaceType = (name: string): WorkspaceType => {
  if (visualizerTools.includes(name)) {
    return "visualizer";
  }

  if (simulatorTools.includes(name)) {
    return "simulator";
  }

  if (calculatorTools.includes(name)) {
    return "calculator";
  }

  return "calculator";
};

// ================= TOOL REGISTRY =================

export const toolRegistry: Record<string, ToolRegistryEntry> =
  Object.fromEntries(
    civilTools.map((tool) => {
      const toolId = tool.route.split("/").filter(Boolean).pop()!;

      return [
        toolId,
        {
          id: tool.id,
          name: tool.name,
          description: tool.description,
          category: tool.category,
          type: getWorkspaceType(tool.name),
        },
      ];
    })
  );
