
export type ForceUnit = "N" | "kN";
export type AreaUnit = "mm2" | "m2";
export type LengthUnit = "mm" | "m";

export interface StressStrainInput {
  force: number;
  forceUnit: ForceUnit;
  area: number;
  areaUnit: AreaUnit;
  originalLength: number;
  lengthUnit: LengthUnit;
  changeInLength: number;
  extensionUnit: LengthUnit;
}

export interface StressStrainResult {
  forceInN: number;
  areaInMm2: number;
  originalLengthInMm: number;
  changeInLengthInMm: number;
  stress: number;
  strain: number;
  strainPercentage: number;
  youngsModulus: number | null;
  elongation: number;
  deformationType: "Tension" | "Compression" | "No deformation";
  stressType: "Tensile stress" | "Compressive stress" | "Zero stress";
}

export interface StressStrainError {
  field: string;
  message: string;
}

export type StressStrainCalculation =
  | {
      success: true;
      data: StressStrainResult;
    }
  | {
      success: false;
      error: StressStrainError;
    };

// ================= UNIT CONVERSIONS =================

const convertForceToN = (
  value: number,
  unit: ForceUnit
): number => {
  return unit === "kN" ? value * 1000 : value;
};

const convertAreaToMm2 = (
  value: number,
  unit: AreaUnit
): number => {
  return unit === "m2" ? value * 1_000_000 : value;
};

const convertLengthToMm = (
  value: number,
  unit: LengthUnit
): number => {
  return unit === "m" ? value * 1000 : value;
};

// ================= VALIDATION =================

const validateInput = (
  input: StressStrainInput
): StressStrainError | null => {
  const {
    force,
    area,
    originalLength,
    changeInLength,
  } = input;

  if (!Number.isFinite(force)) {
    return {
      field: "force",
      message: "Enter a valid force value.",
    };
  }

  if (!Number.isFinite(area) || area <= 0) {
    return {
      field: "area",
      message: "Cross-sectional area must be greater than zero.",
    };
  }

  if (!Number.isFinite(originalLength) || originalLength <= 0) {
    return {
      field: "originalLength",
      message: "Original length must be greater than zero.",
    };
  }

  if (!Number.isFinite(changeInLength)) {
    return {
      field: "changeInLength",
      message: "Enter a valid change in length.",
    };
  }

  return null;
};

// ================= MAIN CALCULATION =================

export const calculateStressStrain = (
  input: StressStrainInput
): StressStrainCalculation => {
  const validationError = validateInput(input);

  if (validationError) {
    return {
      success: false,
      error: validationError,
    };
  }

  const forceInN = convertForceToN(
    input.force,
    input.forceUnit
  );

  const areaInMm2 = convertAreaToMm2(
    input.area,
    input.areaUnit
  );

  const originalLengthInMm = convertLengthToMm(
    input.originalLength,
    input.lengthUnit
  );

  const changeInLengthInMm = convertLengthToMm(
    input.changeInLength,
    input.extensionUnit
  );

  // Normal stress = Force / Area
  // N / mm² = MPa
  const stress = forceInN / areaInMm2;

  // Normal strain = Change in length / Original length
  const strain = changeInLengthInMm / originalLengthInMm;

  // Young's modulus = Stress / Strain
  const youngsModulus =
    strain === 0 ? null : stress / strain;

  const strainPercentage = strain * 100;

  const deformationType =
    changeInLengthInMm > 0
      ? "Tension"
      : changeInLengthInMm < 0
        ? "Compression"
        : "No deformation";

  const stressType =
    stress > 0
      ? "Tensile stress"
      : stress < 0
        ? "Compressive stress"
        : "Zero stress";

  return {
    success: true,
    data: {
      forceInN,
      areaInMm2,
      originalLengthInMm,
      changeInLengthInMm,
      stress,
      strain,
      strainPercentage,
      youngsModulus,
      elongation: changeInLengthInMm,
      deformationType,
      stressType,
    },
  };
};

// ================= FORMATTING =================

export const formatEngineeringValue = (
  value: number | null,
  decimals = 4
): string => {
  if (value === null) return "Not defined";

  if (!Number.isFinite(value)) return "Invalid";

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value);
};

// ================= FORMULAS =================

export const STRESS_STRAIN_FORMULAS = {
  stress: "σ = F / A",
  strain: "ε = ΔL / L",
  youngsModulus: "E = σ / ε",
};
