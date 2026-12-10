
export type BitwiseOperation =  | "AND"  | "OR"  | "XOR"  | "NOT"  | "LSHIFT"  | "RSHIFT"  | "URSHIFT";

export type BitwiseInputBase =  | "binary"  | "decimal"  | "hexadecimal";

export interface BitwiseOperationOption {
  value: BitwiseOperation;
  label: string;
  symbol: string;
  description: string;
  requiresSecondOperand: boolean;
  requiresShiftAmount: boolean;
}

export interface BitwiseResult {
  operation: BitwiseOperation;
  operandA: number;
  operandB: number | null;
  shiftAmount: number | null;
  resultUnsigned: number;
  resultSigned: number;
  binaryA: string;
  binaryB: string | null;
  binaryResult: string;
  decimalUnsigned: string;
  decimalSigned: string;
  hexadecimal: string;
  steps: string[];
}

export const BITWISE_OPERATIONS: BitwiseOperationOption[] = [
  {
    value: "AND",
    label: "Bitwise AND",
    symbol: "&",
    description: "Returns 1 only when both corresponding bits are 1.",
    requiresSecondOperand: true,
    requiresShiftAmount: false,
  },
  {
    value: "OR",
    label: "Bitwise OR",
    symbol: "|",
    description: "Returns 1 when at least one corresponding bit is 1.",
    requiresSecondOperand: true,
    requiresShiftAmount: false,
  },
  {
    value: "XOR",
    label: "Bitwise XOR",
    symbol: "^",
    description: "Returns 1 when corresponding bits are different.",
    requiresSecondOperand: true,
    requiresShiftAmount: false,
  },
  {
    value: "NOT",
    label: "Bitwise NOT",
    symbol: "~",
    description: "Inverts every bit in the 32-bit value.",
    requiresSecondOperand: false,
    requiresShiftAmount: false,
  },
  {
    value: "LSHIFT",
    label: "Left Shift",
    symbol: "<<",
    description: "Shifts bits left and fills empty positions with zeros.",
    requiresSecondOperand: false,
    requiresShiftAmount: true,
  },
  {
    value: "RSHIFT",
    label: "Signed Right Shift",
    symbol: ">>",
    description: "Shifts bits right while preserving the sign bit.",
    requiresSecondOperand: false,
    requiresShiftAmount: true,
  },
  {
    value: "URSHIFT",
    label: "Unsigned Right Shift",
    symbol: ">>>",
    description: "Shifts bits right and fills empty positions with zeros.",
    requiresSecondOperand: false,
    requiresShiftAmount: true,
  },
];

const WORD_BITS = 32;
const MIN_SIGNED = -(2 ** 31);
const MAX_UNSIGNED = 2 ** 32 - 1;

// ================= INPUT PARSING =================

export const parseBitwiseInput = (
  input: string,
  base: BitwiseInputBase
): number => {
  const value = input.trim();

  if (!value) {
    throw new Error("Please enter a value.");
  }

  let parsed: bigint;

  try {
    if (base === "binary") {
      const normalized = value.replace(/^0b/i, "");

      if (!/^[01]+$/.test(normalized)) {
        throw new Error("Enter a valid binary number.");
      }

      parsed = BigInt(`0b${normalized}`);
    } else if (base === "hexadecimal") {
      const normalized = value.replace(/^0x/i, "");

      if (!/^[0-9a-f]+$/i.test(normalized)) {
        throw new Error("Enter a valid hexadecimal number.");
      }

      parsed = BigInt(`0x${normalized}`);
    } else {
      if (!/^-?\d+$/.test(value)) {
        throw new Error("Enter a valid decimal integer.");
      }

      parsed = BigInt(value);
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Invalid input.");
  }

  if (
    parsed < BigInt(MIN_SIGNED) ||
    parsed > BigInt(MAX_UNSIGNED)
  ) {
    throw new Error(
      "Value must be between -2147483648 and 4294967295."
    );
  }

  // Convert signed or unsigned input into a 32-bit bit pattern.
  return Number(BigInt.asUintN(WORD_BITS, parsed));
};

// ================= FORMAT CONVERSION =================

export const toUnsigned32 = (value: number): number => {
  return value >>> 0;
};

export const toSigned32 = (value: number): number => {
  return value | 0;
};

export const toBinary32 = (value: number): string => {
  return toUnsigned32(value)
    .toString(2)
    .padStart(WORD_BITS, "0");
};

export const toHex32 = (value: number): string => {
  return `0x${toUnsigned32(value)
    .toString(16)
    .toUpperCase()
    .padStart(8, "0")}`;
};

// ================= BINARY FORMATTING =================

export const formatBinaryGroups = (binary: string): string => {
  return binary.match(/.{1,4}/g)?.join(" ") ?? binary;
};

// ================= OPERATION HELPERS =================

export const getBitwiseOperation = (
  operation: BitwiseOperation
): BitwiseOperationOption => {
  const selected = BITWISE_OPERATIONS.find(
    (item) => item.value === operation
  );

  if (!selected) {
    throw new Error("Unsupported bitwise operation.");
  }

  return selected;
};

export const getBitwiseInputBases = () => [
  {
    value: "binary" as const,
    label: "Binary (Base 2)",
  },
  {
    value: "decimal" as const,
    label: "Decimal (Base 10)",
  },
  {
    value: "hexadecimal" as const,
    label: "Hexadecimal (Base 16)",
  },
];

// ================= MAIN CALCULATOR =================

export const calculateBitwise = (
  inputA: string,
  inputB: string,
  operation: BitwiseOperation,
  base: BitwiseInputBase,
  shiftAmountInput = "1"
): BitwiseResult => {
  const selectedOperation = getBitwiseOperation(operation);

  const a = parseBitwiseInput(inputA, base);

  let b: number | null = null;
  let shiftAmount: number | null = null;
  let result: number;

  const steps: string[] = [];

  if (selectedOperation.requiresSecondOperand) {
    b = parseBitwiseInput(inputB, base);
  }

  if (selectedOperation.requiresShiftAmount) {
    if (!/^\d+$/.test(shiftAmountInput.trim())) {
      throw new Error("Shift amount must be a whole number.");
    }

    shiftAmount = Number(shiftAmountInput);

    if (
      !Number.isInteger(shiftAmount) ||
      shiftAmount < 0 ||
      shiftAmount > 31
    ) {
      throw new Error(
        "Shift amount must be between 0 and 31."
      );
    }
  }

  const binaryA = toBinary32(a);
  const binaryB = b === null ? null : toBinary32(b);

  steps.push(`Operand A (unsigned): ${a}`);
  steps.push(`Operand A (signed): ${toSigned32(a)}`);
  steps.push(`Operand A (binary): ${formatBinaryGroups(binaryA)}`);

  if (b !== null && binaryB !== null) {
    steps.push(`Operand B (unsigned): ${b}`);
    steps.push(`Operand B (signed): ${toSigned32(b)}`);
    steps.push(`Operand B (binary): ${formatBinaryGroups(binaryB)}`);
  }

  // Perform selected operation.
  switch (operation) {
    case "AND":
      result = (a & b!) >>> 0;
      steps.push(
        "Apply AND: each output bit is 1 only if both input bits are 1."
      );
      break;

    case "OR":
      result = (a | b!) >>> 0;
      steps.push(
        "Apply OR: each output bit is 1 if either input bit is 1."
      );
      break;

    case "XOR":
      result = (a ^ b!) >>> 0;
      steps.push(
        "Apply XOR: each output bit is 1 if the input bits differ."
      );
      break;

    case "NOT":
      result = (~a) >>> 0;
      steps.push("Invert all 32 bits of operand A.");
      break;

    case "LSHIFT":
      result = (a << shiftAmount!) >>> 0;
      steps.push(
        `Shift operand A left by ${shiftAmount} position(s).`
      );
      steps.push(
        "Bits shifted beyond the 32-bit boundary are discarded."
      );
      break;

    case "RSHIFT":
      result = a >> shiftAmount!;
      steps.push(
        `Arithmetic right shift by ${shiftAmount} position(s).`
      );
      steps.push(
        "The sign bit is preserved during the shift."
      );
      break;

    case "URSHIFT":
      result = a >>> shiftAmount!;
      steps.push(
        `Logical right shift by ${shiftAmount} position(s).`
      );
      steps.push("Zeros are inserted from the left.");
      break;

    default:
      throw new Error("Unsupported operation.");
  }

  // Normalize result to an unsigned 32-bit value.
  result = toUnsigned32(result);

  const binaryResult = toBinary32(result);
  const signedResult = toSigned32(result);

  steps.push(
    `Result (binary): ${formatBinaryGroups(binaryResult)}`
  );
  steps.push(`Result (unsigned decimal): ${result}`);
  steps.push(`Result (signed decimal): ${signedResult}`);
  steps.push(`Result (hexadecimal): ${toHex32(result)}`);

  return {
    operation,
    operandA: a,
    operandB: b,
    shiftAmount,
    resultUnsigned: result,
    resultSigned: signedResult,
    binaryA,
    binaryB,
    binaryResult,
    decimalUnsigned: String(result),
    decimalSigned: String(signedResult),
    hexadecimal: toHex32(result),
    steps,
  };
};
