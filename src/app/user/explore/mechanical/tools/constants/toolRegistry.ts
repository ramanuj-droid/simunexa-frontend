
import { mechanicalTools } from "./tools";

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

const visualizerTools: string[] = [];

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

export const mechanicalToolRegistry: Record<
  string,
  ToolRegistryEntry
> = Object.fromEntries(
  mechanicalTools.map((tool) => {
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
