
export type OhmsLawVariable = "voltage" | "current" | "resistance";

export interface OhmsLawInput {
  voltage?: number;
  current?: number;
  resistance?: number;
  solveFor: OhmsLawVariable;
}

export interface OhmsLawResult {
  voltage: number;
  current: number;
  resistance: number;
  power: number;
  solvedFor: OhmsLawVariable;
  formula: string;
}

export const OHMS_LAW_FORMULAS = {
  voltage: "V = I × R",
  current: "I = V / R",
  resistance: "R = V / I",
  power: "P = V × I",
};

export function calculateOhmsLaw(
  input: OhmsLawInput
): OhmsLawResult {
  const { voltage, current, resistance, solveFor } = input;

  const values = { voltage, current, resistance };

  for (const [key, value] of Object.entries(values)) {
    if (key === solveFor) continue;

    if (value === undefined || !Number.isFinite(value)) {
      throw new Error(`Enter a valid ${key}.`);
    }

    if (value < 0) {
      throw new Error(`${key} cannot be negative.`);
    }
  }

  let calculatedVoltage = voltage;
  let calculatedCurrent = current;
  let calculatedResistance = resistance;
  let formula = "";

  switch (solveFor) {
    case "voltage": {
      if (current === undefined || resistance === undefined) {
        throw new Error("Current and resistance are required.");
      }

      calculatedVoltage = current * resistance;
      formula = OHMS_LAW_FORMULAS.voltage;
      break;
    }

    case "current": {
      if (voltage === undefined || resistance === undefined) {
        throw new Error("Voltage and resistance are required.");
      }

      if (resistance === 0) {
        throw new Error("Resistance must be greater than zero.");
      }

      calculatedCurrent = voltage / resistance;
      formula = OHMS_LAW_FORMULAS.current;
      break;
    }

    case "resistance": {
      if (voltage === undefined || current === undefined) {
        throw new Error("Voltage and current are required.");
      }

      if (current === 0) {
        throw new Error("Current must be greater than zero to calculate resistance.");
      }

      calculatedResistance = voltage / current;
      formula = OHMS_LAW_FORMULAS.resistance;
      break;
    }
  }

  if (
    calculatedVoltage === undefined ||
    calculatedCurrent === undefined ||
    calculatedResistance === undefined ||
    !Number.isFinite(calculatedVoltage) ||
    !Number.isFinite(calculatedCurrent) ||
    !Number.isFinite(calculatedResistance)
  ) {
    throw new Error("Unable to calculate the result.");
  }

  return {
    voltage: calculatedVoltage,
    current: calculatedCurrent,
    resistance: calculatedResistance,
    power: calculatedVoltage * calculatedCurrent,
    solvedFor: solveFor,
    formula,
  };
}
