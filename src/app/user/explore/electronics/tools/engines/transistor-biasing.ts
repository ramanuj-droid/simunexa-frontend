
export type BiasType =
  | "fixed"
  | "collector-feedback"
  | "voltage-divider";

export interface TransistorBiasInput {
  biasType: BiasType;
  vcc: number;
  beta: number;
  vbe: number;
  vceSat: number;
  rc: number;
  re: number;
  rb?: number;
  r1?: number;
  r2?: number;
}

export type OperatingRegion =
  | "CUTOFF"
  | "ACTIVE"
  | "SATURATION";

export interface TransistorBiasResult {
  baseCurrent: number;
  collectorCurrent: number;
  emitterCurrent: number;
  baseVoltage: number;
  collectorVoltage: number;
  emitterVoltage: number;
  collectorEmitterVoltage: number;
  operatingRegion: OperatingRegion;
  qPoint: {
    voltage: number;
    current: number;
  };
  theoreticalCollectorCurrent: number;
  formulas: {
    baseCurrent: string;
    collectorCurrent: string;
    emitterCurrent: string;
    collectorEmitterVoltage: string;
  };
}

export type TransistorBiasResponse =
  | {
      success: true;
      data: TransistorBiasResult;
    }
  | {
      success: false;
      error: string;
    };

const isPositive = (value: number | undefined) =>
  value !== undefined &&
  Number.isFinite(value) &&
  value > 0;

export const calculateTransistorBias = (
  input: TransistorBiasInput
): TransistorBiasResponse => {
  const {
    biasType,
    vcc,
    beta,
    vbe,
    vceSat,
    rc,
    re,
    rb,
    r1,
    r2,
  } = input;

  if (
    !isPositive(vcc) ||
    !isPositive(beta) ||
    !isPositive(rc) ||
    !Number.isFinite(vbe) ||
    vbe < 0 ||
    !Number.isFinite(vceSat) ||
    vceSat < 0 ||
    !Number.isFinite(re) ||
    re < 0
  ) {
    return {
      success: false,
      error: "Enter valid transistor and circuit parameters.",
    };
  }

  if (vbe >= vcc || vceSat >= vcc) {
    return {
      success: false,
      error: "VBE and VCE(sat) must be lower than VCC.",
    };
  }

  if (biasType === "fixed" && !isPositive(rb)) {
    return {
      success: false,
      error: "Base resistance RB must be greater than zero.",
    };
  }

  if (
    biasType === "collector-feedback" &&
    !isPositive(rb)
  ) {
    return {
      success: false,
      error: "Feedback resistance RB must be greater than zero.",
    };
  }

  if (
    biasType === "voltage-divider" &&
    (!isPositive(r1) || !isPositive(r2))
  ) {
    return {
      success: false,
      error: "Both divider resistors R1 and R2 must be greater than zero.",
    };
  }

  let baseCurrent = 0;
  let baseVoltage = 0;

  if (biasType === "fixed") {
    baseCurrent =
      (vcc - vbe) /
      (rb! + (beta + 1) * re);

    baseVoltage = vbe + baseCurrent * (beta + 1) * re;
  }

  if (biasType === "collector-feedback") {
    baseCurrent =
      (vcc - vbe) /
      (rb! + beta * rc + (beta + 1) * re);

    baseVoltage = vbe + baseCurrent * (beta + 1) * re;
  }

  if (biasType === "voltage-divider") {
    const rThevenin = (r1! * r2!) / (r1! + r2!);
    const vThevenin = (vcc * r2!) / (r1! + r2!);

    baseCurrent =
      (vThevenin - vbe) /
      (rThevenin + (beta + 1) * re);

    baseVoltage = vThevenin - baseCurrent * rThevenin;
  }

  if (baseCurrent <= 0) {
    return {
      success: true,
      data: {
        baseCurrent: 0,
        collectorCurrent: 0,
        emitterCurrent: 0,
        baseVoltage: 0,
        collectorVoltage: vcc,
        emitterVoltage: 0,
        collectorEmitterVoltage: vcc,
        operatingRegion: "CUTOFF",
        qPoint: {
          voltage: vcc,
          current: 0,
        },
        theoreticalCollectorCurrent: 0,
        formulas: {
          baseCurrent: "IB = 0",
          collectorCurrent: "IC = β × IB",
          emitterCurrent: "IE = IC + IB",
          collectorEmitterVoltage: "VCE = VCC",
        },
      },
    };
  }

  const theoreticalCollectorCurrent = beta * baseCurrent;
  const theoreticalEmitterCurrent =
    (beta + 1) * baseCurrent;

  const theoreticalEmitterVoltage =
    theoreticalEmitterCurrent * re;

  const theoreticalCollectorVoltage =
    vcc - theoreticalCollectorCurrent * rc;

  const theoreticalVce =
    theoreticalCollectorVoltage - theoreticalEmitterVoltage;

  const operatingRegion: OperatingRegion =
    theoreticalVce <= vceSat
      ? "SATURATION"
      : "ACTIVE";

  // In saturation, report the estimated saturated operating point.
  // The active-region theoretical collector current is retained
  // separately for comparison.
  let collectorCurrent = theoreticalCollectorCurrent;
  let emitterCurrent = theoreticalEmitterCurrent;
  let emitterVoltage = theoreticalEmitterVoltage;
  let collectorVoltage = theoreticalCollectorVoltage;
  let collectorEmitterVoltage = theoreticalVce;

  if (operatingRegion === "SATURATION") {
    collectorCurrent =
      (vcc - vceSat) /
      (rc + re * (beta + 1) / beta);

    emitterCurrent =
      collectorCurrent * (beta + 1) / beta;

    emitterVoltage = emitterCurrent * re;
    collectorVoltage = emitterVoltage + vceSat;
    collectorEmitterVoltage = vceSat;
  }

  return {
    success: true,
    data: {
      baseCurrent,
      collectorCurrent,
      emitterCurrent,
      baseVoltage,
      collectorVoltage,
      emitterVoltage,
      collectorEmitterVoltage,
      operatingRegion,
      qPoint: {
        voltage: collectorEmitterVoltage,
        current: collectorCurrent,
      },
      theoreticalCollectorCurrent,
      formulas: {
        baseCurrent:
          biasType === "fixed"
            ? "IB = (VCC - VBE) / [RB + (β + 1)RE]"
            : biasType === "collector-feedback"
              ? "IB = (VCC - VBE) / [RB + βRC + (β + 1)RE]"
              : "IB = (VTH - VBE) / [RTH + (β + 1)RE]",
        collectorCurrent: "IC = β × IB",
        emitterCurrent: "IE = (β + 1) × IB",
        collectorEmitterVoltage: "VCE = VC - VE",
      },
    },
  };
};
