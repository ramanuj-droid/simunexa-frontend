
export type GearConfiguration = "external" | "internal";

export interface GearRatioInput {
  driverTeeth: number;
  drivenTeeth: number;
  inputRPM: number;
  inputTorque: number;
  configuration: GearConfiguration;
}

export interface GearRatioResult {
  gearRatio: number;
  inputRPM: number;
  outputRPM: number;
  inputTorque: number;
  outputTorque: number;
  driverTeeth: number;
  drivenTeeth: number;
  speedChange: "Speed Reduction" | "Speed Increase" | "Direct Drive";
  rotationDirection: "Opposite Direction" | "Same Direction";
  torqueMultiplier: number;
}

export interface GearRatioError {
  field: string;
  message: string;
}

export type GearRatioCalculation =
  | {
      success: true;
      data: GearRatioResult;
    }
  | {
      success: false;
      error: GearRatioError;
    };

// ================= VALIDATION =================

const validateInput = (
  input: GearRatioInput
): GearRatioError | null => {
  if (
    !Number.isFinite(input.driverTeeth) ||
    input.driverTeeth <= 0 ||
    !Number.isInteger(input.driverTeeth)
  ) {
    return {
      field: "driverTeeth",
      message: "Driver gear teeth must be a positive whole number.",
    };
  }

  if (
    !Number.isFinite(input.drivenTeeth) ||
    input.drivenTeeth <= 0 ||
    !Number.isInteger(input.drivenTeeth)
  ) {
    return {
      field: "drivenTeeth",
      message: "Driven gear teeth must be a positive whole number.",
    };
  }

  if (!Number.isFinite(input.inputRPM) || input.inputRPM < 0) {
    return {
      field: "inputRPM",
      message: "Input RPM must be a valid non-negative number.",
    };
  }

  if (
    !Number.isFinite(input.inputTorque) ||
    input.inputTorque < 0
  ) {
    return {
      field: "inputTorque",
      message: "Input torque must be a valid non-negative number.",
    };
  }

  return null;
};

// ================= MAIN CALCULATION =================

export const calculateGearRatio = (
  input: GearRatioInput
): GearRatioCalculation => {
  const validationError = validateInput(input);

  if (validationError) {
    return {
      success: false,
      error: validationError,
    };
  }

  const {
    driverTeeth,
    drivenTeeth,
    inputRPM,
    inputTorque,
    configuration,
  } = input;

  // Gear ratio = Driven gear teeth / Driver gear teeth
  const gearRatio = drivenTeeth / driverTeeth;

  // Output RPM = Input RPM / Gear ratio
  const outputRPM = inputRPM / gearRatio;

  // Ideal torque = Input torque × Gear ratio
  const outputTorque = inputTorque * gearRatio;

  let speedChange: GearRatioResult["speedChange"];

  if (gearRatio > 1) {
    speedChange = "Speed Reduction";
  } else if (gearRatio < 1) {
    speedChange = "Speed Increase";
  } else {
    speedChange = "Direct Drive";
  }

  const rotationDirection =
    configuration === "external"
      ? "Opposite Direction"
      : "Same Direction";

  return {
    success: true,
    data: {
      gearRatio,
      inputRPM,
      outputRPM,
      inputTorque,
      outputTorque,
      driverTeeth,
      drivenTeeth,
      speedChange,
      rotationDirection,
      torqueMultiplier: gearRatio,
    },
  };
};

// ================= CALCULATE DRIVEN TEETH =================

export const calculateDrivenTeeth = (
  driverTeeth: number,
  desiredRatio: number
): number | null => {
  if (
    !Number.isFinite(driverTeeth) ||
    !Number.isInteger(driverTeeth) ||
    driverTeeth <= 0 ||
    !Number.isFinite(desiredRatio) ||
    desiredRatio <= 0
  ) {
    return null;
  }

  return Math.round(driverTeeth * desiredRatio);
};

// ================= FORMATTING =================

export const formatGearValue = (
  value: number,
  decimals = 3
): string => {
  if (!Number.isFinite(value)) return "Invalid";

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value);
};

// ================= FORMULAS =================

export const GEAR_RATIO_FORMULAS = {
  ratio: "GR = T₂ / T₁",
  outputRPM: "N₂ = N₁ / GR",
  outputTorque: "τ₂ = τ₁ × GR",
  drivenTeeth: "T₂ = GR × T₁",
};
