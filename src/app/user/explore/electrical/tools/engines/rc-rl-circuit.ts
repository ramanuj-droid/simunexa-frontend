
export type RCRLOperation =
  | "rc-charging"
  | "rc-discharging"
  | "rl-growth"
  | "rl-decay";

export interface RCRLInput {
  operation: RCRLOperation;
  resistance: number;
  capacitance?: number;
  inductance?: number;
  supplyVoltage?: number;
  initialVoltage?: number;
  initialCurrent?: number;
  time: number;
}

export interface RCRLResult {
  operation: RCRLOperation;
  timeConstant: number;
  settlingTime: number;
  time: number;
  responseValue: number;
  finalValue: number;
  initialValue: number;
  percentageComplete: number;
  formula: string;
  substitutedFormula: string;
  unit: "V" | "A";
  description: string;
}

const validateNonNegative = (value: number, field: string) => {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a valid non-negative number.`);
  }
};

const validatePositive = (value: number, field: string) => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${field} must be greater than zero.`);
  }
};

const roundValue = (value: number) => {
  if (Math.abs(value) < 1e-12) return 0;
  return Number(value.toPrecision(8));
};

export function calculateRCRL(input: RCRLInput): RCRLResult {
  const {
    operation,
    resistance,
    capacitance,
    inductance,
    supplyVoltage = 0,
    initialVoltage = 0,
    initialCurrent = 0,
    time,
  } = input;

  validatePositive(resistance, "Resistance");
  validateNonNegative(time, "Time");

  let timeConstant = 0;
  let responseValue = 0;
  let finalValue = 0;
  let initialValue = 0;
  let percentageComplete = 0;
  let formula = "";
  let substitutedFormula = "";
  let unit: "V" | "A" = "V";
  let description = "";

  if (operation === "rc-charging") {
    validatePositive(capacitance ?? NaN, "Capacitance");
    validateNonNegative(supplyVoltage, "Supply voltage");

    timeConstant = resistance * (capacitance as number);

    initialValue = 0;
    finalValue = supplyVoltage;

    const exponential = Math.exp(-time / timeConstant);

    responseValue = supplyVoltage * (1 - exponential);
    percentageComplete =
      supplyVoltage === 0 ? 100 : (responseValue / supplyVoltage) * 100;

    formula = "Vc(t) = Vs × (1 − e^(−t/RC))";
    substitutedFormula =
      `Vc(${time} s) = ${supplyVoltage} × ` +
      `(1 − e^(−${time}/${resistance} × ${capacitance} ))`;

    description =
      "The capacitor voltage increases exponentially toward the supply voltage.";
  } else if (operation === "rc-discharging") {
    validatePositive(capacitance ?? NaN, "Capacitance");
    validateNonNegative(initialVoltage, "Initial capacitor voltage");

    timeConstant = resistance * (capacitance as number);

    initialValue = initialVoltage;
    finalValue = 0;

    responseValue =
      initialVoltage * Math.exp(-time / timeConstant);

    percentageComplete =
      initialVoltage === 0
        ? 100
        : ((initialVoltage - responseValue) / initialVoltage) * 100;

    formula = "Vc(t) = V0 × e^(−t/RC)";
    substitutedFormula =
      `Vc(${time} s) = ${initialVoltage} × ` +
      `e^(−${time}/(${resistance} × ${capacitance}))`;

    description =
      "The capacitor voltage decreases exponentially toward zero.";
  } else if (operation === "rl-growth") {
    validatePositive(inductance ?? NaN, "Inductance");
    validateNonNegative(supplyVoltage, "Supply voltage");

    timeConstant = (inductance as number) / resistance;

    initialValue = 0;
    finalValue = supplyVoltage / resistance;

    const exponential = Math.exp(-time / timeConstant);

    responseValue = finalValue * (1 - exponential);

    percentageComplete =
      finalValue === 0 ? 100 : (responseValue / finalValue) * 100;

    unit = "A";
    formula = "I(t) = (Vs/R) × (1 − e^(−tR/L))";
    substitutedFormula =
      `I(${time} s) = (${supplyVoltage}/${resistance}) × ` +
      `(1 − e^(−${time} × ${resistance}/${inductance}))`;

    description =
      "The inductor current increases exponentially toward its steady-state value.";
  } else if (operation === "rl-decay") {
    validatePositive(inductance ?? NaN, "Inductance");
    validateNonNegative(initialCurrent, "Initial inductor current");

    timeConstant = (inductance as number) / resistance;

    initialValue = initialCurrent;
    finalValue = 0;

    responseValue =
      initialCurrent * Math.exp(-time / timeConstant);

    percentageComplete =
      initialCurrent === 0
        ? 100
        : ((initialCurrent - responseValue) / initialCurrent) * 100;

    unit = "A";
    formula = "I(t) = I0 × e^(−tR/L)";
    substitutedFormula =
      `I(${time} s) = ${initialCurrent} × ` +
      `e^(−${time} × ${resistance}/${inductance})`;

    description =
      "The inductor current decreases exponentially toward zero.";
  } else {
    throw new Error("Select a valid RC or RL operation.");
  }

  if (!Number.isFinite(timeConstant) || timeConstant <= 0) {
    throw new Error("The calculated time constant is invalid.");
  }

  return {
    operation,
    timeConstant: roundValue(timeConstant),
    settlingTime: roundValue(5 * timeConstant),
    time,
    responseValue: roundValue(responseValue),
    finalValue: roundValue(finalValue),
    initialValue: roundValue(initialValue),
    percentageComplete: roundValue(
      Math.min(100, Math.max(0, percentageComplete))
    ),
    formula,
    substitutedFormula,
    unit,
    description,
  };
}