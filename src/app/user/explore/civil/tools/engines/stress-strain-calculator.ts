
export interface StressStrainInput {
  load: number; // kN
  area: number; // mm²
  originalLength: number; // mm
  extension: number; // mm
}

export interface StressStrainResult {
  load: number;
  stress: number;
  strain: number;
  strainPercentage: number;
  youngsModulus: number;
  originalLength: number;
  extension: number;
  area: number;
  loadingType: "TENSION" | "COMPRESSION" | "ZERO LOAD";
}

export interface StressStrainResponse {
  success: boolean;
  result?: StressStrainResult;
  message?: string;
}

export function calculateStressStrain(
  input: StressStrainInput
): StressStrainResponse {
  const { load, area, originalLength, extension } = input;

  if (
    !Number.isFinite(load) ||
    !Number.isFinite(area) ||
    !Number.isFinite(originalLength) ||
    !Number.isFinite(extension)
  ) {
    return {
      success: false,
      message: "Please enter valid numerical values.",
    };
  }

  if (area <= 0 || originalLength <= 0) {
    return {
      success: false,
      message: "Area and original length must be greater than zero.",
    };
  }

  if (load === 0 && extension === 0) {
    return {
      success: false,
      message:
        "A non-zero load and corresponding extension are required to calculate Young's modulus.",
    };
  }

  const forceN = load * 1000;

  // N/mm² = MPa
  const stress = forceN / area;

  // Engineering strain = change in length / original length
  const strain = extension / originalLength;

  if (strain === 0) {
    return {
      success: false,
      message:
        "Extension cannot be zero when calculating Young's modulus.",
    };
  }

  if (stress === 0) {
    return {
      success: false,
      message:
        "Load cannot be zero when calculating Young's modulus.",
    };
  }

  if (stress * strain <= 0) {
    return {
      success: false,
      message:
        "Load and extension must have matching signs for a positive elastic modulus.",
    };
  }

  const youngsModulus = stress / strain;

  if (!Number.isFinite(youngsModulus) || youngsModulus <= 0) {
    return {
      success: false,
      message: "Unable to calculate a valid Young's modulus.",
    };
  }

  return {
    success: true,
    result: {
      load,
      stress,
      strain,
      strainPercentage: strain * 100,
      youngsModulus,
      originalLength,
      extension,
      area,
      loadingType:
        load > 0
          ? "TENSION"
          : load < 0
            ? "COMPRESSION"
            : "ZERO LOAD",
    },
  };
}
