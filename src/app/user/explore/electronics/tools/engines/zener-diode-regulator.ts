
export interface ZenerRegulatorInput {
  inputVoltage: number;
  zenerVoltage: number;
  seriesResistance: number;
  loadResistance: number;
  minimumZenerCurrent?: number;
  maximumZenerPower?: number;
}

export interface ZenerRegulatorResult {
  seriesCurrent: number;
  loadCurrent: number;
  zenerCurrent: number;
  zenerPower: number;
  resistorPower: number;
  loadVoltage: number;
  recommendedResistance: number;
  regulationStatus: "REGULATING" | "NOT REGULATING";
  zenerPowerStatus: "SAFE" | "OVER LIMIT" | "NOT SPECIFIED";
  resistorPowerStatus: "SAFE" | "OVER LIMIT" | "NOT SPECIFIED";
  formulas: {
    seriesCurrent: string;
    loadCurrent: string;
    zenerCurrent: string;
    zenerPower: string;
    resistorPower: string;
  };
}

export type ZenerRegulatorResponse =
  | { success: true; data: ZenerRegulatorResult }
  | { success: false; error: string };

export const calculateZenerRegulator = (
  input: ZenerRegulatorInput
): ZenerRegulatorResponse => {
  const {
    inputVoltage,
    zenerVoltage,
    seriesResistance,
    loadResistance,
    minimumZenerCurrent = 0,
    maximumZenerPower,
  } = input;

  const values = [
    inputVoltage,
    zenerVoltage,
    seriesResistance,
    loadResistance,
    minimumZenerCurrent,
  ];

  if (
    values.some((value) => !Number.isFinite(value) || value < 0)
  ) {
    return {
      success: false,
      error: "All entered values must be valid non-negative numbers.",
    };
  }

  if (
    inputVoltage <= 0 ||
    zenerVoltage <= 0 ||
    seriesResistance <= 0 ||
    loadResistance <= 0
  ) {
    return {
      success: false,
      error: "Input voltage, Zener voltage, resistance and load resistance must be greater than zero.",
    };
  }

  if (maximumZenerPower !== undefined &&
      (!Number.isFinite(maximumZenerPower) || maximumZenerPower <= 0)) {
    return {
      success: false,
      error: "Maximum Zener power must be greater than zero.",
    };
  }

  if (inputVoltage <= zenerVoltage) {
    return {
      success: false,
      error: "Input voltage must be greater than Zener voltage.",
    };
  }

  const seriesCurrent =
    (inputVoltage - zenerVoltage) / seriesResistance;

  const loadCurrent = zenerVoltage / loadResistance;

  const zenerCurrent = seriesCurrent - loadCurrent;

  const regulationStatus =
    zenerCurrent >= minimumZenerCurrent
      ? "REGULATING"
      : "NOT REGULATING";

  const zenerPower = zenerVoltage * Math.max(0, zenerCurrent);

  const resistorPower =
    seriesCurrent * seriesCurrent * seriesResistance;

  const recommendedResistance =
    (inputVoltage - zenerVoltage) /
    (loadCurrent + minimumZenerCurrent);

  return {
    success: true,
    data: {
      seriesCurrent,
      loadCurrent,
      zenerCurrent,
      zenerPower,
      resistorPower,
      loadVoltage:
        regulationStatus === "REGULATING"
          ? zenerVoltage
          : Math.max(0, inputVoltage - seriesCurrent * seriesResistance),
      recommendedResistance,
      regulationStatus,
      zenerPowerStatus:
        maximumZenerPower === undefined
          ? "NOT SPECIFIED"
          : zenerPower <= maximumZenerPower
            ? "SAFE"
            : "OVER LIMIT",
      resistorPowerStatus: "NOT SPECIFIED",
      formulas: {
        seriesCurrent: "Is = (Vin - Vz) / Rs",
        loadCurrent: "IL = Vz / RL",
        zenerCurrent: "Iz = Is - IL",
        zenerPower: "Pz = Vz × Iz",
        resistorPower: "Pr = Is² × Rs",
      },
    },
  };
};
