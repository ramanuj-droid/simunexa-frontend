export type IEEPrecision = "single" | "double";

export type IEEEClassification = | "Zero" | "Subnormal" | "Normal" | "Infinity" | "NaN";

export interface IEEPrecisionConfig {
  label: string;
  totalBits: 32 | 64;
  exponentBits: 8 | 11;
  fractionBits: 23 | 52;
  bias: 127 | 1023;
}

export interface IEEE754Result {
  input: string;
  precision: IEEPrecision;
  config: IEEPrecisionConfig;
  value: number;
  decodedValue: number;
  bits: string;
  signBit: string;
  exponentBits: string;
  fractionBits: string;
  biasedExponent: number;
  unbiasedExponent: number | null;
  classification: IEEEClassification;
  significand: string;
  hexadecimal: string;
  groupedBits: string;
  steps: string[];
}

export const IEEE_PRECISION_OPTIONS: {
  value: IEEPrecision;
  label: string;
}[] = [
  { value: "single", label: "Single Precision (32-bit)" },
  { value: "double", label: "Double Precision (64-bit)" },
];

export const IEEE_CONFIG: Record<IEEPrecision, IEEPrecisionConfig> = {
  single: {
    label: "Single Precision",
    totalBits: 32,
    exponentBits: 8,
    fractionBits: 23,
    bias: 127,
  },
  double: {
    label: "Double Precision",
    totalBits: 64,
    exponentBits: 11,
    fractionBits: 52,
    bias: 1023,
  },
};

const numberToString = (value: number): string => {
  if (Number.isNaN(value)) return "NaN";
  if (value === Infinity) return "Infinity";
  if (value === -Infinity) return "-Infinity";
  if (Object.is(value, -0)) return "-0";

  return value.toString();
};

const bitsToHex = (bits: string): string => {
  const padded = bits.padStart(Math.ceil(bits.length / 4) * 4, "0");
  let hex = "";

  for (let i = 0; i < padded.length; i += 4) {
    hex += parseInt(padded.slice(i, i + 4), 2).toString(16);
  }

  return `0x${hex.toUpperCase()}`;
};

const groupBits = (
  sign: string,
  exponent: string,
  fraction: string
): string => {
  return `${sign} ${exponent} ${fraction}`;
};

const getClassification = (
  exponentValue: number,
  fractionBits: string,
  config: IEEPrecisionConfig
): IEEEClassification => {
  const maxExponent = 2 ** config.exponentBits - 1;

  if (exponentValue === 0) { return fractionBits.includes("1") ? "Subnormal" : "Zero";  }
  if (exponentValue === maxExponent) { return fractionBits.includes("1") ? "NaN" : "Infinity";  }

  return "Normal";
};

const getSignificand = (
  classification: IEEEClassification,
  fractionBits: string
): string => {
  if (classification === "Normal") {
    return `1.${fractionBits}`;
  }

  if (classification === "Subnormal") {
    return `0.${fractionBits}`;
  }

  return "Not applicable";
};

const parseInput = (input: string): number => {
  const trimmed = input.trim();

  if (!trimmed) {
    throw new Error("Please enter a decimal number.");
  }

  const normalized = trimmed.toLowerCase();

  if (normalized === "nan") return NaN;
  if (normalized === "infinity" || normalized === "+infinity") {
    return Infinity;
  }
  if (normalized === "-infinity") return -Infinity;

  const value = Number(trimmed);

  if (Number.isNaN(value)) {
    throw new Error("Invalid number. Enter a valid decimal value.");
  }

  return value;
};

const encodeFloat = (
  value: number,
  precision: IEEPrecision
): string => {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);

  if (precision === "single") {
    view.setFloat32(0, value, false);

    return view.getUint32(0, false).toString(2).padStart(32, "0");
  }

  view.setFloat64(0, value, false);
  const high = view.getUint32(0, false).toString(2).padStart(32, "0");
  const low = view.getUint32(4, false).toString(2).padStart(32, "0");
  return high + low;
};

const decodeFloat = ( bits: string, precision: IEEPrecision): number => {
  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);

  if (precision === "single") {
    view.setUint32(0, parseInt(bits, 2), false);
    return view.getFloat32(0, false);
  }

  const high = parseInt(bits.slice(0, 32), 2);
  const low = parseInt(bits.slice(32), 2);

  view.setUint32(0, high, false);
  view.setUint32(4, low, false);

  return view.getFloat64(0, false);
};

export const validateIEEEInput = (input: string): boolean => {
  try {
    parseInput(input);
    return true;
  } catch {
    return false;
  }
};

export const convertToIEEE754 = (
  input: string,
  precision: IEEPrecision
): IEEE754Result => {
  const value = parseInput(input);
  const config = IEEE_CONFIG[precision];

  const bits = encodeFloat(value, precision);

  const signBit = bits.slice(0, 1);
  const exponentBits = bits.slice( 1, 1 + config.exponentBits );
  const fractionBits = bits.slice(1 + config.exponentBits);

  const biasedExponent = parseInt(exponentBits, 2);

  const classification = getClassification(
    biasedExponent,
    fractionBits,
    config
  );

  const maxExponent = 2 ** config.exponentBits - 1;

  let unbiasedExponent: number | null = null;

  if (classification === "Normal") {
    unbiasedExponent = biasedExponent - config.bias;
  } else if (classification === "Subnormal") {
    unbiasedExponent = 1 - config.bias;
  }

  const significand = getSignificand(
    classification,
    fractionBits
  );

  const decodedValue = decodeFloat(bits, precision);
  const hexadecimal = bitsToHex(bits);

  const steps = [
    `Input decimal value: ${numberToString(value)}`,
    `Selected format: ${config.label} (${config.totalBits} bits)`,
    `Sign bit: ${signBit} (${signBit === "1" ? "Negative" : "Positive"})`,
    `Exponent bits: ${exponentBits}`,
    `Biased exponent: ${biasedExponent}`,
    `Exponent bias: ${config.bias}`,
    `Fraction / mantissa bits: ${fractionBits}`,
    `Classification: ${classification}`,
  ];

  if (unbiasedExponent !== null) {
    steps.push(`Unbiased exponent: ${unbiasedExponent}`);
  }

  if (classification === "Normal" || classification === "Subnormal") {
    steps.push(`Significand: ${significand}`);
  }

  steps.push(`Final IEEE 754 bits: ${bits}`);
  steps.push(`Hexadecimal representation: ${hexadecimal}`);

  return {
    input,
    precision,
    config,
    value,
    decodedValue,
    bits,
    signBit,
    exponentBits,
    fractionBits,
    biasedExponent,
    unbiasedExponent,
    classification,
    significand,
    hexadecimal,
    groupedBits: groupBits(signBit, exponentBits, fractionBits),
    steps,
  };
};

export const decodeIEEE754 = ( bitsInput: string, precision: IEEPrecision): IEEE754Result => {
  const config = IEEE_CONFIG[precision];
  const bits = bitsInput.replace(/\s/g, "");

  if (!/^[01]+$/.test(bits)) {
    throw new Error("Binary input must contain only 0 and 1.");
  }

  if (bits.length !== config.totalBits) {
    throw new Error(
      `Expected exactly ${config.totalBits} bits for ${config.label}.`
    );
  }

  const signBit = bits.slice(0, 1);
  const exponentBits = bits.slice( 1, 1 + config.exponentBits);
  const fractionBits = bits.slice(1 + config.exponentBits);

  const biasedExponent = parseInt(exponentBits, 2);

  const classification = getClassification(
    biasedExponent,
    fractionBits,
    config
  );

  let unbiasedExponent: number | null = null;

  if (classification === "Normal") {
    unbiasedExponent = biasedExponent - config.bias;
  } else if (classification === "Subnormal") {
    unbiasedExponent = 1 - config.bias;
  }

  const decodedValue = decodeFloat(bits, precision);

  return {
    input: bitsInput,
    precision,
    config,
    value: decodedValue,
    decodedValue,
    bits,
    signBit,
    exponentBits,
    fractionBits,
    biasedExponent,
    unbiasedExponent,
    classification,
    significand: getSignificand(classification, fractionBits),
    hexadecimal: bitsToHex(bits),
    groupedBits: groupBits(signBit, exponentBits, fractionBits),
    steps: [
      `Input binary pattern: ${bits}`,
      `Sign bit: ${signBit}`,
      `Exponent bits: ${exponentBits}`,
      `Biased exponent: ${biasedExponent}`,
      `Exponent bias: ${config.bias}`,
      `Fraction / mantissa bits: ${fractionBits}`,
      `Classification: ${classification}`,
      `Decoded decimal value: ${numberToString(decodedValue)}`,
    ],
  };
};

export const formatIEEEValue = (value: number): string => {
  return numberToString(value);
};

export const getIEEEPrecisionConfig = ( precision: IEEPrecision): IEEPrecisionConfig => {
  return IEEE_CONFIG[precision];
};