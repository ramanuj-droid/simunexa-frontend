export type BinaryOperation =  | "add"  | "subtract"  | "multiply"  | "divide";
export interface BinaryStep {
  title: string;
  description: string;
  calculation?: string;
}

export interface BinaryArithmeticResult {
  firstNumber: string;
  secondNumber: string;
  operation: BinaryOperation;
  decimalResult: string;
  binaryResult: string;
  remainder?: string;
  steps: BinaryStep[];
}

export interface BinaryValidation {
  valid: boolean;
  message: string;
}

// Normalize binary input
export const normalizeBinary = (value: string): string => {
  return value.trim().replace(/\s+/g, "");
};

// Validate binary input
export const validateBinary = (
  value: string
): BinaryValidation => {
  const normalized = normalizeBinary(value);

  if (!normalized) {
    return {
      valid: false,
      message: "Please enter a binary number.",
    };
  }

  const digits = normalized.startsWith("-")
    ? normalized.slice(1)
    : normalized;

  if (!digits) {
    return {
      valid: false,
      message: "Please enter digits after the negative sign.",
    };
  }

  if (!/^[01]+$/.test(digits)) {
    return {
      valid: false,
      message: "Invalid binary number. Only 0 and 1 are allowed.",
    };
  }

  return {
    valid: true,
    message: "Valid binary number.",
  };
};

// Convert binary to decimal BigInt
export const binaryToDecimal = (value: string): bigint => {
  const normalized = normalizeBinary(value);
  const validation = validateBinary(normalized);

  if (!validation.valid) {
    throw new Error(validation.message);
  }

  const isNegative = normalized.startsWith("-");
  const digits = isNegative ? normalized.slice(1) : normalized;

  const decimal = BigInt(`0b${digits}`);

  return isNegative ? -decimal : decimal;
};

// Convert decimal BigInt to binary
export const decimalToBinary = (value: bigint): string => {
  return value.toString(2);
};

// Get operation symbol
export const getOperationSymbol = (
  operation: BinaryOperation
): string => {
  const symbols: Record<BinaryOperation, string> = {
    add: "+",
    subtract: "−",
    multiply: "×",
    divide: "÷",
  };

  return symbols[operation];
};

// Generate arithmetic explanation
export const generateBinarySteps = (
  first: bigint,
  second: bigint,
  operation: BinaryOperation,
  result: bigint,
  remainder?: bigint
): BinaryStep[] => {
  const steps: BinaryStep[] = [
    {
      title: "Convert binary operands to decimal",
      description:
        "Convert both binary numbers into decimal values for arithmetic calculation.",
      calculation: `${first.toString(2)}₂ = ${first.toString(10)}₁₀; ${second.toString(2)}₂ = ${second.toString(10)}₁₀`,
    },
  ];

  switch (operation) {
    case "add":
      steps.push({
        title: "Binary addition",
        description:
          "Add the two binary operands. In binary, 1 + 1 produces 10, so a carry is generated.",
        calculation: `${first.toString(10)} + ${second.toString(10)} = ${result.toString(10)}`,
      });
      break;

    case "subtract":
      steps.push({
        title: "Binary subtraction",
        description:
          "Subtract the second operand from the first. Borrowing is used when a binary digit is insufficient.",
        calculation: `${first.toString(10)} - ${second.toString(10)} = ${result.toString(10)}`,
      });
      break;

    case "multiply":
      steps.push({
        title: "Binary multiplication",
        description:
          "Multiply the operands using binary multiplication. Each partial product is shifted according to its bit position.",
        calculation: `${first.toString(10)} × ${second.toString(10)} = ${result.toString(10)}`,
      });
      break;

    case "divide":
      steps.push({
        title: "Binary division",
        description:
          "Divide the first operand by the second. The quotient and remainder are calculated using integer division.",
        calculation: `${first.toString(10)} ÷ ${second.toString(10)} = ${result.toString(10)} remainder ${remainder?.toString(10) ?? "0"}`,
      });
      break;
  }

  steps.push({
    title: "Convert result back to binary",
    description:
      "Convert the decimal arithmetic result into its binary representation.",
    calculation: `${result.toString(10)}₁₀ = ${result.toString(2)}₂`,
  });

  if (operation === "divide" && remainder !== undefined) {
    steps.push({
      title: "Division remainder",
      description:
        "Any remaining value after integer division is reported separately.",
      calculation: `${remainder.toString(10)}₁₀ = ${remainder.toString(2)}₂`,
    });
  }

  return steps;
};

// Main binary arithmetic function
export const calculateBinary = (
  firstInput: string,
  secondInput: string,
  operation: BinaryOperation
): BinaryArithmeticResult => {
  const firstValidation = validateBinary(firstInput);
  const secondValidation = validateBinary(secondInput);

  if (!firstValidation.valid) {
    throw new Error(`First number: ${firstValidation.message}`);
  }

  if (!secondValidation.valid) {
    throw new Error(`Second number: ${secondValidation.message}`);
  }

  if (!["add", "subtract", "multiply", "divide"].includes(operation)) {
    throw new Error("Unsupported arithmetic operation.");
  }

  const first = binaryToDecimal(firstInput);
  const second = binaryToDecimal(secondInput);

  let result: bigint;
  let remainder: bigint | undefined;

  switch (operation) {
    case "add":
      result = first + second;
      break;

    case "subtract":
      result = first - second;
      break;

    case "multiply":
      result = first * second;
      break;

    case "divide":
      if (second === 0n) {
        throw new Error("Division by zero is not allowed.");
      }

      result = first / second;
      remainder = first % second;
      break;
  }

  const steps = generateBinarySteps(first, second, operation, result, remainder  );

  return {
    firstNumber: normalizeBinary(firstInput),
    secondNumber: normalizeBinary(secondInput),
    operation,
    decimalResult: result.toString(10),
    binaryResult: decimalToBinary(result),
    ...(remainder !== undefined && {
      remainder: decimalToBinary(remainder),
    }),
    steps,
  };
};

// Get supported operations
export const getBinaryOperations = (): {
  value: BinaryOperation;
  label: string;
  symbol: string;
}[] => {
  return [
    { value: "add", label: "Addition", symbol: "+" },
    { value: "subtract", label: "Subtraction", symbol: "−" },
    { value: "multiply", label: "Multiplication", symbol: "×" },
    { value: "divide", label: "Division", symbol: "÷" },
  ];
};
