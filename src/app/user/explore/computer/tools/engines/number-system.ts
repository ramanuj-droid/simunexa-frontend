
export type NumberBase = 2 | 8 | 10 | 16;

export type NumberBaseName =
  | "Binary"
  | "Octal"
  | "Decimal"
  | "Hexadecimal";

export interface ConversionStep {
  title: string;
  description: string;
  calculation?: string;
}

export interface NumberConversionResult {
  input: string;
  sourceBase: NumberBase;
  targetBase: NumberBase;
  decimalValue: bigint;
  result: string;
  representations: {
    binary: string;
    octal: string;
    decimal: string;
    hexadecimal: string;
  };
  steps: ConversionStep[];
}

export interface ValidationResult {
  valid: boolean;
  message: string;
}

const BASE_NAMES: Record<NumberBase, NumberBaseName> = {
  2: "Binary",
  8: "Octal",
  10: "Decimal",
  16: "Hexadecimal",
};

const BASE_DIGITS: Record<NumberBase, string> = {
  2: "01",
  8: "01234567",
  10: "0123456789",
  16: "0123456789ABCDEF",
};

// Normalize input
export const normalizeNumber = (value: string): string => {
  return value.trim().replace(/\s+/g, "").toUpperCase();
};

// Validate number according to selected base
export const validateNumber = (
  value: string,
  base: NumberBase
): ValidationResult => {
  const normalized = normalizeNumber(value);

  if (!normalized) {
    return {
      valid: false,
      message: "Please enter a number.",
    };
  }

  if (!BASE_DIGITS[base]) {
    return {
      valid: false,
      message: "Unsupported number base.",
    };
  }

  const isNegative = normalized.startsWith("-");
  const digits = isNegative ? normalized.slice(1) : normalized;

  if (!digits) {
    return {
      valid: false,
      message: "Please enter digits after the negative sign.",
    };
  }

  const allowedDigits = BASE_DIGITS[base];

  for (const digit of digits) {
    if (!allowedDigits.includes(digit)) {
      return {
        valid: false,
        message: `Invalid digit "${digit}" for ${BASE_NAMES[base]}.`,
      };
    }
  }

  return {
    valid: true,
    message: "Valid number.",
  };
};

// Convert a number from its selected base into decimal
export const toDecimal = (
  value: string,
  base: NumberBase
): bigint => {
  const normalized = normalizeNumber(value);

  const validation = validateNumber(normalized, base);

  if (!validation.valid) {
    throw new Error(validation.message);
  }

  const isNegative = normalized.startsWith("-");
  const digits = isNegative ? normalized.slice(1) : normalized;

  let decimal = 0n;

  for (const digit of digits) {
    const digitValue = BigInt(parseInt(digit, 36));

    decimal = decimal * BigInt(base) + digitValue;
  }

  return isNegative ? -decimal : decimal;
};

// Convert decimal bigint into the requested base
export const fromDecimal = (
  value: bigint,
  base: NumberBase
): string => {
  if (!BASE_DIGITS[base]) {
    throw new Error("Unsupported number base.");
  }

  if (value === 0n) return "0";

  const isNegative = value < 0n;
  let remaining = isNegative ? -value : value;

  const digits = BASE_DIGITS[base];
  const divisor = BigInt(base);

  let result = "";

  while (remaining > 0n) {
    const remainder = Number(remaining % divisor);

    result = digits[remainder] + result;
    remaining = remaining / divisor;
  }

  return isNegative ? `-${result}` : result;
};

// Generate conversion explanation steps
export const generateConversionSteps = (
  value: string,
  sourceBase: NumberBase,
  targetBase: NumberBase,
  decimalValue: bigint,
  result: string
): ConversionStep[] => {
  const steps: ConversionStep[] = [
    {
      title: "Identify the source base",
      description: `The input ${value} is represented in ${BASE_NAMES[sourceBase]} (base ${sourceBase}).`,
    },
    {
      title: "Convert to decimal",
      description: "Use positional notation to convert the input into decimal.",
      calculation: `${value} (base ${sourceBase}) = ${decimalValue.toString()} (base 10)`,
    },
  ];

  if (sourceBase === targetBase) {
    steps.push({
      title: "Conversion complete",
      description: "The source and target bases are identical.",
      calculation: result,
    });

    return steps;
  }

  if (targetBase === 10) {
    steps.push({
      title: "Final result",
      description: "The decimal value is the requested result.",
      calculation: `${result} (base 10)`,
    });

    return steps;
  }

  steps.push({
    title: `Convert decimal to ${BASE_NAMES[targetBase]}`,
    description: `Repeatedly divide the absolute decimal value by ${targetBase} and read the remainders in reverse order.`,
    calculation: `${decimalValue.toString()} (base 10) = ${result} (base ${targetBase})`,
  });

  steps.push({
    title: "Final result",
    description: "The number has been successfully converted.",
    calculation: result,
  });

  return steps;
};

// Main conversion function
export const convertNumber = (
  value: string,
  sourceBase: NumberBase,
  targetBase: NumberBase
): NumberConversionResult => {
  const normalized = normalizeNumber(value);

  const validation = validateNumber(normalized, sourceBase);

  if (!validation.valid) {
    throw new Error(validation.message);
  }

  const decimalValue = toDecimal(normalized, sourceBase);

  const result = fromDecimal(decimalValue, targetBase);

  const representations = {
    binary: fromDecimal(decimalValue, 2),
    octal: fromDecimal(decimalValue, 8),
    decimal: decimalValue.toString(),
    hexadecimal: fromDecimal(decimalValue, 16),
  };

  const steps = generateConversionSteps(
    normalized,
    sourceBase,
    targetBase,
    decimalValue,
    result
  );

  return {
    input: normalized,
    sourceBase,
    targetBase,
    decimalValue,
    result,
    representations,
    steps,
  };
};

// Get a readable base name
export const getBaseName = (base: NumberBase): NumberBaseName => {
  return BASE_NAMES[base];
};

// Get supported bases
export const getSupportedBases = (): NumberBase[] => {
  return [2, 8, 10, 16];
};
