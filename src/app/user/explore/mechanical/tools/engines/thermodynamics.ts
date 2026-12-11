
export type HeatUnit = "kJ" | "J";
export type EnergyUnit = "kJ" | "J";
export type PressureUnit = "kPa" | "Pa" | "bar";
export type VolumeUnit = "m3" | "L";
export type TemperatureUnit = "C" | "K";

export type GasVariable = "pressure" | "volume" | "mass" | "temperature";

export interface SensibleHeatInput {
  mass: number;
  specificHeat: number;
  initialTemperature: number;
  finalTemperature: number;
}

export interface SensibleHeatResult {
  heatKJ: number;
  heatJ: number;
  temperatureChange: number;
  direction: "absorbed" | "released" | "no change";
}

export interface IdealGasInput {
  solveFor: GasVariable;
  pressureKPa: number;
  volumeM3: number;
  massKg: number;
  temperatureC: number;
  gasConstant: number;
}

export interface IdealGasResult {
  solvedVariable: GasVariable;
  value: number;
  unit: string;
  pressureKPa: number;
  volumeM3: number;
  massKg: number;
  temperatureK: number;
  gasConstant: number;
}

export interface FirstLawInput {
  mode: "solve-internal-energy" | "solve-heat" | "solve-work";
  heatKJ: number;
  workKJ: number;
  internalEnergyChangeKJ: number;
}

export interface FirstLawResult {
  heatKJ: number;
  workKJ: number;
  internalEnergyChangeKJ: number;
  explanation: string;
}

export type CalculationResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// ================= CONSTANTS =================

export const UNIVERSAL_GAS_CONSTANT = 8.314462618;

export const COMMON_GAS_CONSTANTS = [
  { name: "Air", value: 0.287 },
  { name: "Nitrogen", value: 0.2968 },
  { name: "Oxygen", value: 0.2598 },
  { name: "Carbon Dioxide", value: 0.1889 },
  { name: "Hydrogen", value: 4.124 },
  { name: "Helium", value: 2.0769 },
  { name: "Water Vapour", value: 0.4615 },
];

// ================= HELPERS =================

const isPositive = (value: number) =>
  Number.isFinite(value) && value > 0;

const isFiniteNumber = (value: number) =>
  Number.isFinite(value);

export const celsiusToKelvin = (temperatureC: number): number =>
  temperatureC + 273.15;

export const kelvinToCelsius = (temperatureK: number): number =>
  temperatureK - 273.15;

export const formatThermoValue = (
  value: number,
  decimals = 4
): string => {
  if (!Number.isFinite(value)) return "Invalid";

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(value);
};

// ================= SENSIBLE HEAT =================

// Q = m × cp × ΔT
// mass: kg
// specific heat: kJ/(kg·K)
// temperatures: °C (temperature difference is equivalent in K)
// result: kJ

export const calculateSensibleHeat = (
  input: SensibleHeatInput
): CalculationResult<SensibleHeatResult> => {
  const { mass, specificHeat, initialTemperature, finalTemperature } =
    input;

  if (!isPositive(mass)) {
    return { success: false, error: "Mass must be greater than zero." };
  }

  if (!isPositive(specificHeat)) {
    return {
      success: false,
      error: "Specific heat capacity must be greater than zero.",
    };
  }

  if (
    !isFiniteNumber(initialTemperature) ||
    !isFiniteNumber(finalTemperature)
  ) {
    return {
      success: false,
      error: "Enter valid initial and final temperatures.",
    };
  }

  if (initialTemperature < -273.15 || finalTemperature < -273.15) {
    return {
      success: false,
      error: "Temperature cannot be below absolute zero.",
    };
  }

  const temperatureChange = finalTemperature - initialTemperature;
  const heatKJ = mass * specificHeat * temperatureChange;

  return {
    success: true,
    data: {
      heatKJ,
      heatJ: heatKJ * 1000,
      temperatureChange,
      direction:
        heatKJ > 0
          ? "absorbed"
          : heatKJ < 0
            ? "released"
            : "no change",
    },
  };
};

// ================= IDEAL GAS LAW =================

// PV = mRT
// P: kPa, V: m³, m: kg, R: kJ/(kg·K), T: K
// kPa·m³ = kJ

export const calculateIdealGas = (
  input: IdealGasInput
): CalculationResult<IdealGasResult> => {
  const {
    solveFor,
    pressureKPa,
    volumeM3,
    massKg,
    temperatureC,
    gasConstant,
  } = input;

  const temperatureK = celsiusToKelvin(temperatureC);

  if (!isPositive(gasConstant)) {
    return {
      success: false,
      error: "Specific gas constant must be greater than zero.",
    };
  }

  if (solveFor !== "pressure" && !isPositive(pressureKPa)) {
    return {
      success: false,
      error: "Pressure must be greater than zero.",
    };
  }

  if (solveFor !== "volume" && !isPositive(volumeM3)) {
    return {
      success: false,
      error: "Volume must be greater than zero.",
    };
  }

  if (solveFor !== "mass" && !isPositive(massKg)) {
    return {
      success: false,
      error: "Mass must be greater than zero.",
    };
  }

  if (solveFor !== "temperature" && !isPositive(temperatureK)) {
    return {
      success: false,
      error: "Temperature must be above absolute zero.",
    };
  }

  let value = 0;
  let unit = "";

  switch (solveFor) {
    case "pressure":
      value = (massKg * gasConstant * temperatureK) / volumeM3;
      unit = "kPa";
      break;

    case "volume":
      value = (massKg * gasConstant * temperatureK) / pressureKPa;
      unit = "m³";
      break;

    case "mass":
      value = (pressureKPa * volumeM3) / (gasConstant * temperatureK);
      unit = "kg";
      break;

    case "temperature":
      value = (pressureKPa * volumeM3) / (massKg * gasConstant);
      unit = "K";
      break;
  }

  if (!isFiniteNumber(value) || value <= 0) {
    return {
      success: false,
      error: "The calculation did not produce a valid positive result.",
    };
  }

  const solvedTemperatureK =
    solveFor === "temperature" ? value : temperatureK;

  return {
    success: true,
    data: {
      solvedVariable: solveFor,
      value,
      unit,
      pressureKPa: solveFor === "pressure" ? value : pressureKPa,
      volumeM3: solveFor === "volume" ? value : volumeM3,
      massKg: solveFor === "mass" ? value : massKg,
      temperatureK: solvedTemperatureK,
      gasConstant,
    },
  };
};

// ================= FIRST LAW OF THERMODYNAMICS =================

// Closed system convention:
// ΔU = Q - W
// Q positive: heat enters system
// W positive: work done by system

export const calculateFirstLaw = (
  input: FirstLawInput
): CalculationResult<FirstLawResult> => {
  const { mode, heatKJ, workKJ, internalEnergyChangeKJ } = input;

  if (
    !isFiniteNumber(heatKJ) ||
    !isFiniteNumber(workKJ) ||
    !isFiniteNumber(internalEnergyChangeKJ)
  ) {
    return {
      success: false,
      error: "All energy values must be valid numbers.",
    };
  }

  let result: FirstLawResult;

  switch (mode) {
    case "solve-internal-energy": {
      const deltaU = heatKJ - workKJ;

      result = {
        heatKJ,
        workKJ,
        internalEnergyChangeKJ: deltaU,
        explanation: "Change in internal energy = Heat supplied − Work done by system.",
      };
      break;
    }

    case "solve-heat": {
      const heat = internalEnergyChangeKJ + workKJ;

      result = {
        heatKJ: heat,
        workKJ,
        internalEnergyChangeKJ,
        explanation: "Heat supplied = Change in internal energy + Work done by system.",
      };
      break;
    }

    case "solve-work": {
      const work = heatKJ - internalEnergyChangeKJ;

      result = {
        heatKJ,
        workKJ: work,
        internalEnergyChangeKJ,
        explanation: "Work done by system = Heat supplied − Change in internal energy.",
      };
      break;
    }
  }

  return {
    success: true,
    data: result,
  };
};

// ================= FORMULA REFERENCE =================

export const THERMODYNAMICS_FORMULAS = {
  sensibleHeat: "Q = m × cp × (T₂ − T₁)",
  idealGas: "P × V = m × R × T",
  firstLaw: "ΔU = Q − W",
  temperatureConversion: "T(K) = T(°C) + 273.15",
};
