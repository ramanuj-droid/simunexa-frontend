
export type DrawingMode = "actual-to-drawing" | "drawing-to-actual";

export type DrawingUnit = "mm" | "cm" | "m";

export interface DrawingScale {
  label: string;
  numerator: number;
  denominator: number;
  description: string;
}

export interface EngineeringDrawingInput {
  mode: DrawingMode;
  dimension: number;
  unit: DrawingUnit;
  scaleNumerator: number;
  scaleDenominator: number;
}

export interface EngineeringDrawingResult {
  inputDimension: number;
  inputUnit: DrawingUnit;
  resultDimension: number;
  resultUnit: DrawingUnit;
  scale: string;
  scaleFactor: number;
  mode: DrawingMode;
}

export interface EngineeringDrawingError {
  field: string;
  message: string;
}

export type EngineeringDrawingCalculation =
  | {
      success: true;
      data: EngineeringDrawingResult;
    }
  | {
      success: false;
      error: EngineeringDrawingError;
    };

// ================= STANDARD SCALES =================

export const STANDARD_DRAWING_SCALES: DrawingScale[] = [
  {
    label: "1:1",
    numerator: 1,
    denominator: 1,
    description: "Full size",
  },
  {
    label: "1:2",
    numerator: 1,
    denominator: 2,
    description: "Half size",
  },
  {
    label: "1:5",
    numerator: 1,
    denominator: 5,
    description: "One-fifth size",
  },
  {
    label: "1:10",
    numerator: 1,
    denominator: 10,
    description: "One-tenth size",
  },
  {
    label: "1:20",
    numerator: 1,
    denominator: 20,
    description: "One-twentieth size",
  },
  {
    label: "1:50",
    numerator: 1,
    denominator: 50,
    description: "One-fiftieth size",
  },
  {
    label: "2:1",
    numerator: 2,
    denominator: 1,
    description: "Double size",
  },
  {
    label: "5:1",
    numerator: 5,
    denominator: 1,
    description: "Five times size",
  },
  {
    label: "10:1",
    numerator: 10,
    denominator: 1,
    description: "Ten times size",
  },
];

// ================= SHEET SIZE REFERENCE =================

export interface DrawingSheet {
  name: string;
  width: number;
  height: number;
  unit: "mm";
}

export const DRAWING_SHEET_SIZES: DrawingSheet[] = [
  { name: "A0", width: 841, height: 1189, unit: "mm" },
  { name: "A1", width: 594, height: 841, unit: "mm" },
  { name: "A2", width: 420, height: 594, unit: "mm" },
  { name: "A3", width: 297, height: 420, unit: "mm" },
  { name: "A4", width: 210, height: 297, unit: "mm" },
];

// ================= LINE TYPE REFERENCE =================

export interface DrawingLineType {
  name: string;
  purpose: string;
  pattern: "solid" | "dashed" | "chain" | "thin";
}

export const ENGINEERING_LINE_TYPES: DrawingLineType[] = [
  {
    name: "Continuous Thick",
    purpose: "Visible outlines and edges",
    pattern: "solid",
  },
  {
    name: "Continuous Thin",
    purpose: "Dimension lines, extension lines and hatching",
    pattern: "thin",
  },
  {
    name: "Dashed Thin",
    purpose: "Hidden outlines and edges",
    pattern: "dashed",
  },
  {
    name: "Chain Thin",
    purpose: "Centre lines and axes of symmetry",
    pattern: "chain",
  },
];

// ================= UNIT CONVERSION =================

const unitToMM = (value: number, unit: DrawingUnit): number => {
  switch (unit) {
    case "mm":
      return value;
    case "cm":
      return value * 10;
    case "m":
      return value * 1000;
  }
};

const mmToUnit = (value: number, unit: DrawingUnit): number => {
  switch (unit) {
    case "mm":
      return value;
    case "cm":
      return value / 10;
    case "m":
      return value / 1000;
  }
};

// ================= VALIDATION =================

const validateDrawingInput = (
  input: EngineeringDrawingInput
): EngineeringDrawingError | null => {
  if (!Number.isFinite(input.dimension) || input.dimension < 0) {
    return {
      field: "dimension",
      message: "Dimension must be a valid non-negative number.",
    };
  }

  if (
    !Number.isFinite(input.scaleNumerator) ||
    input.scaleNumerator <= 0
  ) {
    return {
      field: "scaleNumerator",
      message: "Scale numerator must be greater than zero.",
    };
  }

  if (
    !Number.isFinite(input.scaleDenominator) ||
    input.scaleDenominator <= 0
  ) {
    return {
      field: "scaleDenominator",
      message: "Scale denominator must be greater than zero.",
    };
  }

  return null;
};

// ================= MAIN CALCULATION =================

export const calculateDrawingDimension = (
  input: EngineeringDrawingInput
): EngineeringDrawingCalculation => {
  const validationError = validateDrawingInput(input);

  if (validationError) {
    return {
      success: false,
      error: validationError,
    };
  }

  const dimensionInMM = unitToMM(input.dimension, input.unit);

  const scaleFactor =
    input.scaleNumerator / input.scaleDenominator;

  let resultInMM: number;
  let resultUnit: DrawingUnit;

  if (input.mode === "actual-to-drawing") {
    resultInMM = dimensionInMM * scaleFactor;
    resultUnit = "mm";
  } else {
    resultInMM = dimensionInMM / scaleFactor;
    resultUnit = "mm";
  }

  const resultDimension = mmToUnit(resultInMM, resultUnit);

  return {
    success: true,
    data: {
      inputDimension: input.dimension,
      inputUnit: input.unit,
      resultDimension,
      resultUnit,
      scale: `${input.scaleNumerator}:${input.scaleDenominator}`,
      scaleFactor,
      mode: input.mode,
    },
  };
};

// ================= FORMAT VALUE =================

export const formatDrawingValue = (
  value: number,
  decimals = 4
): string => {
  if (!Number.isFinite(value)) return "Invalid";

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value);
};

// ================= FORMULAS =================

export const ENGINEERING_DRAWING_FORMULAS = {
  actualToDrawing: "Drawing Length = Actual Length × Scale Factor",
  drawingToActual: "Actual Length = Drawing Length ÷ Scale Factor",
  scale: "Scale Factor = Scale Numerator ÷ Scale Denominator",
};
