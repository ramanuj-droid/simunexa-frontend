
export interface ColumnLoadInput {
  axialLoad: number;
  width: number;
  depth: number;
  allowableStress: number;
}

export interface ColumnLoadResult {
  crossSectionalArea: number;
  appliedStress: number;
  allowableStress: number;
  loadCapacity: number;
  utilization: number;
  remainingCapacity: number;
  status: "SAFE" | "EXCEEDED";
}

export interface ColumnCalculationResponse {
  success: boolean;
  error?: string;
  result?: ColumnLoadResult;
}

const round = (value: number): number =>
  Math.round(value * 10000) / 10000;

export const calculateColumnLoad = (
  input: ColumnLoadInput
): ColumnCalculationResponse => {
  const { axialLoad, width, depth, allowableStress } = input;

  if (
    !Number.isFinite(axialLoad) ||
    !Number.isFinite(width) ||
    !Number.isFinite(depth) ||
    !Number.isFinite(allowableStress)
  ) {
    return {
      success: false,
      error: "Please enter valid numerical values.",
    };
  }

  if (axialLoad < 0) {
    return {
      success: false,
      error: "Axial load cannot be negative.",
    };
  }

  if (width <= 0 || depth <= 0) {
    return {
      success: false,
      error: "Column width and depth must be greater than zero.",
    };
  }

  if (allowableStress <= 0) {
    return {
      success: false,
      error: "Allowable compressive stress must be greater than zero.",
    };
  }

  // Area in mm²
  const crossSectionalArea = width * depth;

  // Convert applied load from kN to N.
  // 1 MPa = 1 N/mm²
  const appliedStress =
    (axialLoad * 1000) / crossSectionalArea;

  // Capacity in kN
  const loadCapacity =
    (allowableStress * crossSectionalArea) / 1000;

  const utilization =
    (appliedStress / allowableStress) * 100;

  const remainingCapacity = loadCapacity - axialLoad;

  const status =
    appliedStress <= allowableStress
      ? "SAFE"
      : "EXCEEDED";

  return {
    success: true,
    result: {
      crossSectionalArea: round(crossSectionalArea),
      appliedStress: round(appliedStress),
      allowableStress: round(allowableStress),
      loadCapacity: round(loadCapacity),
      utilization: round(utilization),
      remainingCapacity: round(remainingCapacity),
      status,
    },
  };
};
