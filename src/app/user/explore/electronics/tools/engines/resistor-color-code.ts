
export type ResistorBandCount = 4 | 5 | 6;

export type ResistorColor =
  | "black"
  | "brown"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "violet"
  | "gray"
  | "white"
  | "gold"
  | "silver"
  | "none";

export interface ResistorColorOption {
  name: ResistorColor;
  label: string;
  hex: string;
}

export interface ResistorColorCodeInput {
  bandCount: ResistorBandCount;
  bands: ResistorColor[];
}

export interface ResistorColorCodeResult {
  significantDigits: number;
  multiplier: number;
  tolerance: number;
  nominalResistanceOhms: number;
  minimumResistanceOhms: number;
  maximumResistanceOhms: number;
  temperatureCoefficient: number | null;
  formattedResistance: string;
  formattedRange: string;
  formula: string;
}

export const resistorColors: ResistorColorOption[] = [
  { name: "black", label: "Black", hex: "#171717" },
  { name: "brown", label: "Brown", hex: "#8B4513" },
  { name: "red", label: "Red", hex: "#E53935" },
  { name: "orange", label: "Orange", hex: "#F57C00" },
  { name: "yellow", label: "Yellow", hex: "#FDD835" },
  { name: "green", label: "Green", hex: "#2E9D50" },
  { name: "blue", label: "Blue", hex: "#1976D2" },
  { name: "violet", label: "Violet", hex: "#7E57C2" },
  { name: "gray", label: "Gray", hex: "#9E9E9E" },
  { name: "white", label: "White", hex: "#FFFFFF" },
  { name: "gold", label: "Gold", hex: "#D4AF37" },
  { name: "silver", label: "Silver", hex: "#C0C0C0" },
  { name: "none", label: "None", hex: "#E5E7EB" },
];

const digitValues: Partial<Record<ResistorColor, number>> = {
  black: 0,
  brown: 1,
  red: 2,
  orange: 3,
  yellow: 4,
  green: 5,
  blue: 6,
  violet: 7,
  gray: 8,
  white: 9,
};

const multiplierValues: Partial<Record<ResistorColor, number>> = {
  black: 1,
  brown: 10,
  red: 100,
  orange: 1_000,
  yellow: 10_000,
  green: 100_000,
  blue: 1_000_000,
  violet: 10_000_000,
  gray: 100_000_000,
  white: 1_000_000_000,
  gold: 0.1,
  silver: 0.01,
};

const toleranceValues: Partial<Record<ResistorColor, number>> = {
  brown: 1,
  red: 2,
  green: 0.5,
  blue: 0.25,
  violet: 0.1,
  gray: 0.05,
  gold: 5,
  silver: 10,
  none: 20,
};

const temperatureCoefficientValues: Partial<
  Record<ResistorColor, number>
> = {
  brown: 100,
  red: 50,
  orange: 15,
  yellow: 25,
  green: 20,
  blue: 10,
  violet: 5,
};

const getRequiredBandCount = (
  bandCount: ResistorBandCount
): number => bandCount;

const formatResistance = (value: number): string => {
  if (value >= 1_000_000) {
    return `${Number((value / 1_000_000).toPrecision(5))} MΩ`;
  }

  if (value >= 1_000) {
    return `${Number((value / 1_000).toPrecision(5))} kΩ`;
  }

  return `${Number(value.toPrecision(5))} Ω`;
};

export function calculateResistorColorCode(
  input: ResistorColorCodeInput
): ResistorColorCodeResult {
  const { bandCount, bands } = input;

  if (![4, 5, 6].includes(bandCount)) {
    throw new Error("Select a valid resistor band count.");
  }

  if (bands.length !== getRequiredBandCount(bandCount)) {
    throw new Error(`A ${bandCount}-band resistor requires ${bandCount} colors.`);
  }

  const significantBandCount = bandCount === 4 ? 2 : 3;

  const significantBands = bands.slice(0, significantBandCount);
  const multiplierColor = bands[significantBandCount];
  const toleranceColor = bands[significantBandCount + 1];
  const temperatureColor =
    bandCount === 6 ? bands[5] : null;

  const digits = significantBands.map((color) => {
    const value = digitValues[color];

    if (value === undefined) {
      throw new Error(
        `${color} is not valid for a significant digit band.`
      );
    }

    return value;
  });

  const multiplier = multiplierValues[multiplierColor];

  if (multiplier === undefined) {
    throw new Error("Invalid multiplier color.");
  }

  const tolerance = toleranceValues[toleranceColor];

  if (tolerance === undefined) {
    throw new Error("Invalid tolerance color.");
  }

  let significantDigits = 0;

  for (const digit of digits) {
    significantDigits =
      significantDigits * 10 + digit;
  }

  const nominalResistanceOhms =
    significantDigits * multiplier;

  if (
    !Number.isFinite(nominalResistanceOhms) ||
    nominalResistanceOhms <= 0
  ) {
    throw new Error("The calculated resistance must be greater than zero.");
  }

  const toleranceAmount =
    nominalResistanceOhms * (tolerance / 100);

  const minimumResistanceOhms =
    nominalResistanceOhms - toleranceAmount;

  const maximumResistanceOhms =
    nominalResistanceOhms + toleranceAmount;

  let temperatureCoefficient: number | null = null;

  if (temperatureColor !== null) {
    temperatureCoefficient =
      temperatureCoefficientValues[temperatureColor];

    if (temperatureCoefficient === undefined) {
      throw new Error(
        "Invalid temperature coefficient color for the sixth band."
      );
    }
  }

  const digitFormula = digits.join("");
  const formula = `${digitFormula} × ${multiplier} Ω`;

  return {
    significantDigits,
    multiplier,
    tolerance,
    nominalResistanceOhms,
    minimumResistanceOhms,
    maximumResistanceOhms,
    temperatureCoefficient,
    formattedResistance: formatResistance(nominalResistanceOhms),
    formattedRange:
      `${formatResistance(minimumResistanceOhms)} – ${formatResistance(maximumResistanceOhms)}`,
    formula,
  };
}
