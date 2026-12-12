
export type BJTType = "NPN" | "PNP";

export interface BJTInput {
  transistorType: BJTType;
  baseCurrent: number;
  currentGain: number;
  collectorEmitterVoltage: number;
  saturationVoltage?: number;
  maximumCollectorCurrent?: number;
  maximumPowerDissipation?: number;
}

export type BJTOperatingRegion =
  | "CUTOFF"
  | "FORWARD ACTIVE"
  | "SATURATION";

export interface BJTResult {
  collectorCurrent: number;
  emitterCurrent: number;
  collectorEmitterVoltage: number;
  powerDissipation: number;
  operatingRegion: BJTOperatingRegion;
  qPoint: {
    voltage: number;
    current: number;
  };
  currentGain: number;
  collectorCurrentStatus: "SAFE" | "OVER LIMIT" | "NOT SPECIFIED";
  powerStatus: "SAFE" | "OVER LIMIT" | "NOT SPECIFIED";
  formulas: {
    collectorCurrent: string;
    emitterCurrent: string;
    power: string;
  };
}

export type BJTResponse =
  | { success: true; data: BJTResult }
  | { success: false; error: string };

export const calculateBJTOperatingPoint = (
  input: BJTInput
): BJTResponse => {
  const {
    transistorType,
    baseCurrent,
    currentGain,
    collectorEmitterVoltage,
    saturationVoltage = 0.2,
    maximumCollectorCurrent,
    maximumPowerDissipation,
  } = input;

  const values = [
    baseCurrent,
    currentGain,
    collectorEmitterVoltage,
    saturationVoltage,
  ];

  if (
    values.some(
      (value) => !Number.isFinite(value) || value < 0
    )
  ) {
    return {
      success: false,
      error: "Enter valid non-negative numerical values.",
    };
  }

  if (currentGain <= 0) {
    return {
      success: false,
      error: "Current gain β must be greater than zero.",
    };
  }

  if (
    maximumCollectorCurrent !== undefined &&
    (!Number.isFinite(maximumCollectorCurrent) ||
      maximumCollectorCurrent <= 0)
  ) {
    return {
      success: false,
      error: "Maximum collector current must be greater than zero.",
    };
  }

  if (
    maximumPowerDissipation !== undefined &&
    (!Number.isFinite(maximumPowerDissipation) ||
      maximumPowerDissipation <= 0)
  ) {
    return {
      success: false,
      error: "Maximum power dissipation must be greater than zero.",
    };
  }

  const collectorCurrent = currentGain * baseCurrent;
  const emitterCurrent = collectorCurrent + baseCurrent;

  let operatingRegion: BJTOperatingRegion;

  if (baseCurrent === 0) {
    operatingRegion = "CUTOFF";
  } else if (collectorEmitterVoltage <= saturationVoltage) {
    operatingRegion = "SATURATION";
  } else {
    operatingRegion = "FORWARD ACTIVE";
  }

  const powerDissipation =
    collectorCurrent * collectorEmitterVoltage;

  return {
    success: true,
    data: {
      collectorCurrent,
      emitterCurrent,
      collectorEmitterVoltage,
      powerDissipation,
      operatingRegion,
      qPoint: {
        voltage: collectorEmitterVoltage,
        current: collectorCurrent,
      },
      currentGain,
      collectorCurrentStatus:
        maximumCollectorCurrent === undefined
          ? "NOT SPECIFIED"
          : collectorCurrent <= maximumCollectorCurrent
            ? "SAFE"
            : "OVER LIMIT",
      powerStatus:
        maximumPowerDissipation === undefined
          ? "NOT SPECIFIED"
          : powerDissipation <= maximumPowerDissipation
            ? "SAFE"
            : "OVER LIMIT",
      formulas: {
        collectorCurrent: "IC = β × IB",
        emitterCurrent: "IE = IC + IB",
        power: "P ≈ VCE × IC",
      },
    },
  };
};
