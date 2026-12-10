
import { cseTools } from "./tools";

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

const visualizerTools = [
  "Sorting Algorithm Visualizer",
  "Searching Algorithm Visualizer",
  "Graph Algorithm Visualizer",
  "Linked List Visualizer",
];

const simulatorTools = [
  "Logic Gate Simulator",
  "Stack & Queue Simulator",
  "CPU Scheduling Simulator",
  "Page Replacement Simulator",
  "Disk Scheduling Simulator",
  "Memory Allocation Simulator",
];

const calculatorTools = [
  "Number System Converter",
  "Binary Arithmetic Calculator",
  "1's & 2's Complement Calculator",
  "IEEE 754 Converter",
  "Bitwise Operations Calculator",
];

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

export const toolRegistry: Record<string, ToolRegistryEntry> =
  Object.fromEntries(
    cseTools.map((tool) => {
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
