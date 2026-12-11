
import { electricalTools } from "./tools";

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

// Add tool names here when their interfaces become visualizers.
const visualizerTools: string[] = [];

// Add tool names here when their interfaces become simulators.
const simulatorTools: string[] = [];

const getWorkspaceType = (name: string): WorkspaceType => {
  if (visualizerTools.includes(name)) {
    return "visualizer";
  }

  if (simulatorTools.includes(name)) {
    return "simulator";
  }

  return "calculator";
};

export const electricalToolRegistry: Record<
  string,
  ToolRegistryEntry
> = Object.fromEntries(
  electricalTools.map((tool) => {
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
