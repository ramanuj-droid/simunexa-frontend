
export type BitWidth = 4 | 8 | 16 | 32;

export type ComplementType = "ones" | "twos";

export interface ComplementStep {
  title: string;
  description: string;
  calculation?: string;
}

export interface ComplementResult {
  input: string;
  bitWidth: BitWidth;
  originalBits: string;
  onesComplement: string;
  twosComplement: string;
  selectedResult: string;
  selectedType: ComplementType;
  originalDecimal: string;
  onesDecimal: string;
  twosDecimal: string;
  carryOutDiscarded: boolean;
  steps: ComplementStep[];
}

export interface ComplementValidation {
  valid: boolean;
  message: string;
}

export const BIT_WIDTH_OPTIONS: BitWidth[] = [4, 8, 16, 32];

export const normalizeBinary = (value: string): string =>
  value.trim().replace(/\s+/g, "");

export const validateComplementInput = (
  value: string,
  bitWidth: BitWidth
): ComplementValidation => {
  const normalized = normalizeBinary(value);

  if (!normalized) {
    return {
      valid: false,
      message: "Please enter a binary number.",
    };
  }

  if (!/^[01]+$/.test(normalized)) {
    return {
      valid: false,
      message: "Only binary digits 0 and 1 are allowed.",
    };
  }

  if (!BIT_WIDTH_OPTIONS.includes(bitWidth)) {
    return {
      valid: false,
      message: "Unsupported bit width.",
    };
  }

  if (normalized.length > bitWidth) {
    return {
      valid: false,
      message: `Input exceeds the selected ${bitWidth}-bit width.`,
    };
  }

  return {
    valid: true,
    message: "Valid binary input.",
  };
};

// Pad the input to the selected bit width.
export const padBinary = (
  value: string,
  bitWidth: BitWidth
): string => {
  const normalized = normalizeBinary(value);

  const validation = validateComplementInput(
    normalized,
    bitWidth
  );

  if (!validation.valid) {
    throw new Error(validation.message);
  }

  return normalized.padStart(bitWidth, "0");
};

// Invert every bit.
export const calculateOnesComplement = (
  binary: string
): string => {
  if (!/^[01]+$/.test(binary)) {
    throw new Error("Invalid binary input.");
  }

  return binary
    .split("")
    .map((bit) => (bit === "0" ? "1" : "0"))
    .join("");
};

// Calculate two's complement using fixed-width arithmetic.
export const calculateTwosComplement = (
  binary: string
): {
  result: string;
  carryOutDiscarded: boolean;
} => {
  const ones = calculateOnesComplement(binary);

  const sum = BigInt(`0b${ones}`) + 1n;
  const modulus = 1n << BigInt(binary.length);

  const carryOutDiscarded = sum >= modulus;

  const result = (sum % modulus)
    .toString(2)
    .padStart(binary.length, "0");

  return {
    result,
    carryOutDiscarded,
  };
};

// Interpret a fixed-width bit pattern as a signed two's complement integer.
export const binaryToSignedDecimal = (
  binary: string
): bigint => {
  if (!/^[01]+$/.test(binary)) {
    throw new Error("Invalid binary input.");
  }

  const unsignedValue = BigInt(`0b${binary}`);
  const signBit = binary[0];

  if (signBit === "1") {
    return unsignedValue - (1n << BigInt(binary.length));
  }

  return unsignedValue;
};

// Generate the conversion explanation.
export const generateComplementSteps = (
  original: string,
  ones: string,
  twos: string,
  carryOutDiscarded: boolean,
  selectedType: ComplementType
): ComplementStep[] => {
  const steps: ComplementStep[] = [
    {
      title: "Prepare the binary number",
      description:
        "The input is padded with leading zeros to match the selected bit width.",
      calculation: original,
    },
    {
      title: "Calculate 1's complement",
      description:
        "Invert every bit: replace each 0 with 1 and each 1 with 0.",
      calculation: `${original} → ${ones}`,
    },
    {
      title: "Calculate 2's complement",
      description:
        "Add 1 to the 1's complement. Any carry beyond the selected bit width is discarded.",
      calculation: `${ones} + 1 = ${twos}`,
    },
  ];

  if (carryOutDiscarded) {
    steps.push({
      title: "Discard the carry-out",
      description:
        "The addition generated a carry beyond the selected bit width. Fixed-width arithmetic discards this extra carry.",
    });
  }

  steps.push({
    title: "Selected result",
    description:
      selectedType === "ones"
        ? "The selected result is the 1's complement."
        : "The selected result is the 2's complement.",
    calculation:
      selectedType === "ones" ? ones : twos,
  });

  return steps;
};

// Main complement calculator.
export const calculateComplement = (
  input: string,
  bitWidth: BitWidth,
  selectedType: ComplementType = "twos"
): ComplementResult => {
  const validation = validateComplementInput(
    input,
    bitWidth
  );

  if (!validation.valid) {
    throw new Error(validation.message);
  }

  const originalBits = padBinary(input, bitWidth);

  const onesComplement =
    calculateOnesComplement(originalBits);

  const {
    result: twosComplement,
    carryOutDiscarded,
  } = calculateTwosComplement(originalBits);

  const selectedResult =
    selectedType === "ones"
      ? onesComplement
      : twosComplement;

  return {
    input: normalizeBinary(input),
    bitWidth,
    originalBits,
    onesComplement,
    twosComplement,
    selectedResult,
    selectedType,
    originalDecimal:
      binaryToSignedDecimal(originalBits).toString(),
    onesDecimal:
      binaryToSignedDecimal(onesComplement).toString(),
    twosDecimal:
      binaryToSignedDecimal(twosComplement).toString(),
    carryOutDiscarded,
    steps: generateComplementSteps(
      originalBits,
      onesComplement,
      twosComplement,
      carryOutDiscarded,
      selectedType
    ),
  };
};
