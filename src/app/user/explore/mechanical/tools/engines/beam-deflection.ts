
export type BeamSupport = "simply-supported" | "cantilever";
export type BeamLoadType = "point-load" | "udl";
export type ForceUnit = "N" | "kN";
export type LengthUnit = "mm" | "m";
export type ModulusUnit = "MPa" | "GPa";
export type InertiaUnit = "mm4" | "m4";

export interface BeamDeflectionInput {
  support: BeamSupport;
  loadType: BeamLoadType;
  load: number;
  loadUnit: ForceUnit;
  length: number;
  lengthUnit: LengthUnit;
  youngsModulus: number;
  modulusUnit: ModulusUnit;
  momentOfInertia: number;
  inertiaUnit: InertiaUnit;
}

export interface BeamDeflectionResult {
  loadInN: number;
  lengthInMm: number;
  youngsModulusInMPa: number;
  momentOfInertiaInMm4: number;
  maximumDeflection: number;
  maximumSlope: number;
  leftReaction: number | null;
  rightReaction: number | null;
  maximumBendingMoment: number;
  deflectionType: "Downward" | "Upward" | "No deflection";
  supportLabel: string;
  loadLabel: string;
}

export interface BeamDeflectionError {
  field: string;
  message: string;
}

export type BeamDeflectionCalculation =
  | {
      success: true;
      data: BeamDeflectionResult;
    }
  | {
      success: false;
      error: BeamDeflectionError;
    };

// ================= UNIT CONVERSIONS =================

const convertForceToN = (
  value: number,
  unit: ForceUnit
): number => (unit === "kN" ? value * 1000 : value);

const convertLengthToMm = (
  value: number,
  unit: LengthUnit
): number => (unit === "m" ? value * 1000 : value);

const convertModulusToMPa = (
  value: number,
  unit: ModulusUnit
): number => (unit === "GPa" ? value * 1000 : value);

const convertInertiaToMm4 = (
  value: number,
  unit: InertiaUnit
): number => (unit === "m4" ? value * 1e12 : value);

// ================= VALIDATION =================

const validateInput = (
  input: BeamDeflectionInput
): BeamDeflectionError | null => {
  if (!Number.isFinite(input.load) || input.load < 0) {
    return {
      field: "load",
      message: "Load must be a valid non-negative number.",
    };
  }

  if (!Number.isFinite(input.length) || input.length <= 0) {
    return {
      field: "length",
      message: "Beam length must be greater than zero.",
    };
  }

  if (
    !Number.isFinite(input.youngsModulus) ||
    input.youngsModulus <= 0
  ) {
    return {
      field: "youngsModulus",
      message: "Young's modulus must be greater than zero.",
    };
  }

  if (
    !Number.isFinite(input.momentOfInertia) ||
    input.momentOfInertia <= 0
  ) {
    return {
      field: "momentOfInertia",
      message: "Moment of inertia must be greater than zero.",
    };
  }

  return null;
};

// ================= MAIN CALCULATION =================

export const calculateBeamDeflection = (
  input: BeamDeflectionInput
): BeamDeflectionCalculation => {
  const validationError = validateInput(input);

  if (validationError) {
    return {
      success: false,
      error: validationError,
    };
  }

  const loadInN = convertForceToN(
    input.load,
    input.loadUnit
  );

  const lengthInMm = convertLengthToMm(
    input.length,
    input.lengthUnit
  );

  const youngsModulusInMPa = convertModulusToMPa(
    input.youngsModulus,
    input.modulusUnit
  );

  const momentOfInertiaInMm4 = convertInertiaToMm4(
    input.momentOfInertia,
    input.inertiaUnit
  );

  const EI =
    youngsModulusInMPa * momentOfInertiaInMm4;

  let maximumDeflection = 0;
  let maximumSlope = 0;
  let leftReaction: number | null = null;
  let rightReaction: number | null = null;
  let maximumBendingMoment = 0;

  if (
    input.support === "simply-supported" &&
    input.loadType === "point-load"
  ) {
    // Central point load on simply supported beam
    maximumDeflection =
      (loadInN * Math.pow(lengthInMm, 3)) / (48 * EI);

    maximumSlope =
      (loadInN * Math.pow(lengthInMm, 2)) / (16 * EI);

    leftReaction = loadInN / 2;
    rightReaction = loadInN / 2;

    maximumBendingMoment =
      (loadInN * lengthInMm) / 4;
  } else if (
    input.support === "simply-supported" &&
    input.loadType === "udl"
  ) {
    // Uniformly distributed load over entire span
    const loadPerMm = loadInN / lengthInMm;

    maximumDeflection =
      (5 * loadPerMm * Math.pow(lengthInMm, 4)) /
      (384 * EI);

    maximumSlope =
      (loadPerMm * Math.pow(lengthInMm, 3)) /
      (24 * EI);

    leftReaction = loadInN / 2;
    rightReaction = loadInN / 2;

    maximumBendingMoment =
      (loadInN * lengthInMm) / 8;
  } else if (
    input.support === "cantilever" &&
    input.loadType === "point-load"
  ) {
    // Point load at free end of cantilever
    maximumDeflection =
      (loadInN * Math.pow(lengthInMm, 3)) /
      (3 * EI);

    maximumSlope =
      (loadInN * Math.pow(lengthInMm, 2)) /
      (2 * EI);

    maximumBendingMoment =
      loadInN * lengthInMm;
  } else if (
    input.support === "cantilever" &&
    input.loadType === "udl"
  ) {
    // Uniformly distributed load over entire cantilever
    const loadPerMm = loadInN / lengthInMm;

    maximumDeflection =
      (loadPerMm * Math.pow(lengthInMm, 4)) /
      (8 * EI);

    maximumSlope =
      (loadPerMm * Math.pow(lengthInMm, 3)) /
      (6 * EI);

    maximumBendingMoment =
      (loadInN * lengthInMm) / 2;
  }

  const deflectionType =
    maximumDeflection > 0
      ? "Downward"
      : "No deflection";

  return {
    success: true,
    data: {
      loadInN,
      lengthInMm,
      youngsModulusInMPa,
      momentOfInertiaInMm4,
      maximumDeflection,
      maximumSlope,
      leftReaction,
      rightReaction,
      maximumBendingMoment,
      deflectionType,
      supportLabel:
        input.support === "cantilever"
          ? "Cantilever"
          : "Simply Supported",
      loadLabel:
        input.loadType === "point-load"
          ? "Central / Free-end Point Load"
          : "Uniformly Distributed Load",
    },
  };
};

// ================= FORMATTING =================

export const formatBeamValue = (
  value: number | null,
  decimals = 4
): string => {
  if (value === null) return "N/A";
  if (!Number.isFinite(value)) return "Invalid";

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value);
};

// ================= FORMULAS =================

export const BEAM_DEFLECTION_FORMULAS = {
  simplySupportedPoint:
    "δmax = PL³ / 48EI",

  simplySupportedUDL:
    "δmax = 5wL⁴ / 384EI",

  cantileverPoint:
    "δmax = PL³ / 3EI",

  cantileverUDL:
    "δmax = wL⁴ / 8EI",
};
