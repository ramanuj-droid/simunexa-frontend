
export type KirchhoffMode = "kcl" | "kvl";

export type CurrentDirection = "entering" | "leaving";

export interface KCLBranch {
  id: number;
  current: number;
  direction: CurrentDirection;
}

export interface KCLInput {
  branches: KCLBranch[];
  unknownDirection: CurrentDirection;
}

export interface KCLResult {
  unknownCurrent: number;
  unknownDirection: CurrentDirection;
  totalEntering: number;
  totalLeaving: number;
  formula: string;
}

export interface KVLInput {
  sourceVoltage: number;
  knownDrops: number[];
}

export interface KVLResult {
  sourceVoltage: number;
  knownVoltageDrop: number;
  unknownVoltageDrop: number;
  formula: string;
}

export function calculateKCL(input: KCLInput): KCLResult {
  const { branches, unknownDirection } = input;

  if (!branches || branches.length < 1) {
    throw new Error("Enter at least one known branch current.");
  }

  branches.forEach((branch, index) => {
    if (!Number.isFinite(branch.current) || branch.current < 0) {
      throw new Error(
        `Branch ${index + 1} must have a valid non-negative current.`
      );
    }
  });

  const totalEntering = branches
    .filter((branch) => branch.direction === "entering")
    .reduce((sum, branch) => sum + branch.current, 0);

  const totalLeaving = branches
    .filter((branch) => branch.direction === "leaving")
    .reduce((sum, branch) => sum + branch.current, 0);

  const unknownCurrent =
    unknownDirection === "entering"
      ? totalLeaving - totalEntering
      : totalEntering - totalLeaving;

  if (unknownCurrent < -1e-10) {
    throw new Error(
      "The selected direction is inconsistent with the known currents. Change the unknown current direction."
    );
  }

  const normalizedCurrent = Math.abs(unknownCurrent) < 1e-10
    ? 0
    : unknownCurrent;

  return {
    unknownCurrent: normalizedCurrent,
    unknownDirection,
    totalEntering,
    totalLeaving,
    formula: "Σ I entering = Σ I leaving",
  };
}

export function calculateKVL(input: KVLInput): KVLResult {
  const { sourceVoltage, knownDrops } = input;

  if (!Number.isFinite(sourceVoltage) || sourceVoltage <= 0) {
    throw new Error("Source voltage must be greater than zero.");
  }

  if (!knownDrops || knownDrops.length < 1) {
    throw new Error("Enter at least one known voltage drop.");
  }

  knownDrops.forEach((drop, index) => {
    if (!Number.isFinite(drop) || drop < 0) {
      throw new Error(
        `Voltage drop ${index + 1} must be a valid non-negative value.`
      );
    }
  });

  const knownVoltageDrop = knownDrops.reduce(
    (sum, drop) => sum + drop,
    0
  );

  const unknownVoltageDrop = sourceVoltage - knownVoltageDrop;

  if (unknownVoltageDrop < -1e-10) {
    throw new Error(
      "The known voltage drops exceed the source voltage. Check your inputs."
    );
  }

  const normalizedDrop = Math.abs(unknownVoltageDrop) < 1e-10
    ? 0
    : unknownVoltageDrop;

  return {
    sourceVoltage,
    knownVoltageDrop,
    unknownVoltageDrop: normalizedDrop,
    formula: "Σ V rises = Σ V drops",
  };
}
