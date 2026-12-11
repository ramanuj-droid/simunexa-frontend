
export type CircuitType = "series" | "parallel";

export interface CircuitResistor {
  id: number;
  resistance: number;
}

export interface SeriesParallelInput {
  circuitType: CircuitType;
  supplyVoltage: number;
  resistors: CircuitResistor[];
}

export interface ResistorResult {
  id: number;
  resistance: number;
  voltage: number;
  current: number;
  power: number;
}

export interface SeriesParallelResult {
  circuitType: CircuitType;
  equivalentResistance: number;
  totalVoltage: number;
  totalCurrent: number;
  totalPower: number;
  resistors: ResistorResult[];
  formula: string;
}

export function calculateSeriesParallelCircuit(
  input: SeriesParallelInput
): SeriesParallelResult {
  const { circuitType, supplyVoltage, resistors } = input;

  if (!Number.isFinite(supplyVoltage) || supplyVoltage < 0) {
    throw new Error("Supply voltage must be a valid non-negative number.");
  }

  if (!resistors || resistors.length < 2) {
    throw new Error("A minimum of two resistors is required.");
  }

  resistors.forEach((resistor, index) => {
    if (
      !Number.isFinite(resistor.resistance) ||
      resistor.resistance <= 0
    ) {
      throw new Error(
        `Resistor ${index + 1} must have a resistance greater than zero.`
      );
    }
  });

  let equivalentResistance: number;
  let formula: string;

  if (circuitType === "series") {
    equivalentResistance = resistors.reduce(
      (total, resistor) => total + resistor.resistance,
      0
    );

    formula = "Rₑq = R₁ + R₂ + R₃ + ...";
  } else {
    const reciprocalSum = resistors.reduce(
      (total, resistor) => total + 1 / resistor.resistance,
      0
    );

    equivalentResistance = 1 / reciprocalSum;
    formula = "1 / Rₑq = 1/R₁ + 1/R₂ + 1/R₃ + ...";
  }

  if (
    !Number.isFinite(equivalentResistance) ||
    equivalentResistance <= 0
  ) {
    throw new Error("Unable to calculate equivalent resistance.");
  }

  const totalCurrent =
    equivalentResistance === 0
      ? 0
      : supplyVoltage / equivalentResistance;

  const resistorResults: ResistorResult[] = resistors.map(
    (resistor) => {
      let voltage: number;
      let current: number;

      if (circuitType === "series") {
        current = totalCurrent;
        voltage = current * resistor.resistance;
      } else {
        voltage = supplyVoltage;
        current = voltage / resistor.resistance;
      }

      return {
        id: resistor.id,
        resistance: resistor.resistance,
        voltage,
        current,
        power: voltage * current,
      };
    }
  );

  const totalPower = supplyVoltage * totalCurrent;

  return {
    circuitType,
    equivalentResistance,
    totalVoltage: supplyVoltage,
    totalCurrent,
    totalPower,
    resistors: resistorResults,
    formula,
  };
}
