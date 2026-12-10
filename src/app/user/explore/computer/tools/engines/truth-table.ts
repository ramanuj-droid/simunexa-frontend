
export type BooleanOperator =
  | "AND"
  | "OR"
  | "NOT"
  | "XOR"
  | "NAND"
  | "NOR"
  | "XNOR";

export interface TruthTableRow {
  inputs: Record<string, boolean>;
  output: boolean;
}

export interface TruthTableResult {
  expression: string;
  variables: string[];
  rows: TruthTableRow[];
  trueCount: number;
  falseCount: number;
  minterms: number[];
  maxterms: number[];
}

type Token =
  | { type: "variable"; value: string }
  | { type: "constant"; value: boolean }
  | { type: "operator"; value: BooleanOperator }
  | { type: "left-paren" }
  | { type: "right-paren" };

type ASTNode =
  | { type: "variable"; name: string }
  | { type: "constant"; value: boolean }
  | { type: "unary"; operator: "NOT"; operand: ASTNode }
  | {
      type: "binary";
      operator: Exclude<BooleanOperator, "NOT">;
      left: ASTNode;
      right: ASTNode;
    };

export const TRUTH_TABLE_PRESETS = [
  {
    label: "AND",
    expression: "A AND B",
  },
  {
    label: "OR",
    expression: "A OR B",
  },
  {
    label: "XOR",
    expression: "A XOR B",
  },
  {
    label: "NAND",
    expression: "A NAND B",
  },
  {
    label: "NOR",
    expression: "A NOR B",
  },
  {
    label: "XNOR",
    expression: "A XNOR B",
  },
  {
    label: "Three-variable expression",
    expression: "(A AND B) OR NOT C",
  },
];

const MAX_VARIABLES = 6;

const OPERATOR_ALIASES: Record<string, BooleanOperator> = {
  AND: "AND",
  OR: "OR",
  NOT: "NOT",
  XOR: "XOR",
  NAND: "NAND",
  NOR: "NOR",
  XNOR: "XNOR",
};

const SYMBOL_ALIASES: Record<string, BooleanOperator> = {
  "&": "AND",
  "*": "AND",
  ".": "AND",
  "|": "OR",
  "+": "OR",
  "~": "NOT",
  "!": "NOT",
  "^": "XOR",
};

const tokenize = (expression: string): Token[] => {
  const tokens: Token[] = [];
  let position = 0;

  while (position < expression.length) {
    const remaining = expression.slice(position);

    if (/^\s+/.test(remaining)) {
      position += remaining.match(/^\s+/)![0].length;
      continue;
    }

    const wordMatch = remaining.match(/^[A-Za-z]+/);

    if (wordMatch) {
      const word = wordMatch[0].toUpperCase();
      position += wordMatch[0].length;

      if (OPERATOR_ALIASES[word]) {
        tokens.push({
          type: "operator",
          value: OPERATOR_ALIASES[word],
        });
      } else if (word.length === 1) {
        tokens.push({
          type: "variable",
          value: word,
        });
      } else {
        throw new Error(`Unknown keyword: ${word}`);
      }

      continue;
    }

    const character = remaining[0];
    position += 1;

    if (character === "0" || character === "1") {
      tokens.push({
        type: "constant",
        value: character === "1",
      });
    } else if (character === "(") {
      tokens.push({ type: "left-paren" });
    } else if (character === ")") {
      tokens.push({ type: "right-paren" });
    } else if (SYMBOL_ALIASES[character]) {
      tokens.push({
        type: "operator",
        value: SYMBOL_ALIASES[character],
      });
    } else {
      throw new Error(`Invalid character: ${character}`);
    }
  }

  if (tokens.length === 0) {
    throw new Error("Please enter a Boolean expression.");
  }

  return tokens;
};

class BooleanParser {
  private position = 0;

  constructor(private readonly tokens: Token[]) {}

  private current(): Token | undefined {
    return this.tokens[this.position];
  }

  private consume(): Token {
    const token = this.current();

    if (!token) {
      throw new Error("Unexpected end of expression.");
    }

    this.position += 1;
    return token;
  }

  parse(): ASTNode {
    const node = this.parseOr();

    if (this.position < this.tokens.length) {
      throw new Error("Unexpected token. Check your expression.");
    }

    return node;
  }

  private parsePrimary(): ASTNode {
    const token = this.consume();

    if (token.type === "variable") {
      return {
        type: "variable",
        name: token.value,
      };
    }

    if (token.type === "constant") {
      return {
        type: "constant",
        value: token.value,
      };
    }

    if (token.type === "left-paren") {
      const node = this.parseOr();

      if (this.current()?.type !== "right-paren") {
        throw new Error("Missing closing parenthesis.");
      }

      this.consume();
      return node;
    }

    throw new Error("Expected a variable, constant, or opening parenthesis.");
  }

  private parseUnary(): ASTNode {
    if (
      this.current()?.type === "operator" &&
      this.current()?.value === "NOT"
    ) {
      this.consume();

      return {
        type: "unary",
        operator: "NOT",
        operand: this.parseUnary(),
      };
    }

    return this.parsePrimary();
  }

  private parseAnd(): ASTNode {
    let left = this.parseUnary();

    while (
      this.current()?.type === "operator" &&
      ["AND", "NAND"].includes(this.current()!.value)
    ) {
      const operator = this.consume() as {
        type: "operator";
        value: "AND" | "NAND";
      };

      left = {
        type: "binary",
        operator: operator.value,
        left,
        right: this.parseUnary(),
      };
    }

    return left;
  }

  private parseXor(): ASTNode {
    let left = this.parseAnd();

    while (
      this.current()?.type === "operator" &&
      ["XOR", "XNOR"].includes(this.current()!.value)
    ) {
      const operator = this.consume() as {
        type: "operator";
        value: "XOR" | "XNOR";
      };

      left = {
        type: "binary",
        operator: operator.value,
        left,
        right: this.parseAnd(),
      };
    }

    return left;
  }

  private parseOr(): ASTNode {
    let left = this.parseXor();

    while (
      this.current()?.type === "operator" &&
      ["OR", "NOR"].includes(this.current()!.value)
    ) {
      const operator = this.consume() as {
        type: "operator";
        value: "OR" | "NOR";
      };

      left = {
        type: "binary",
        operator: operator.value,
        left,
        right: this.parseXor(),
      };
    }

    return left;
  }
}

// ================= VARIABLE DETECTION =================

const collectVariables = (node: ASTNode): string[] => {
  const variables = new Set<string>();

  const visit = (current: ASTNode) => {
    if (current.type === "variable") {
      variables.add(current.name);
      return;
    }

    if (current.type === "unary") {
      visit(current.operand);
      return;
    }

    if (current.type === "binary") {
      visit(current.left);
      visit(current.right);
    }
  };

  visit(node);

  return [...variables].sort();
};

// ================= EXPRESSION EVALUATION =================

const evaluateNode = (
  node: ASTNode,
  inputs: Record<string, boolean>
): boolean => {
  if (node.type === "constant") {
    return node.value;
  }

  if (node.type === "variable") {
    return inputs[node.name];
  }

  if (node.type === "unary") {
    return !evaluateNode(node.operand, inputs);
  }

  const left = evaluateNode(node.left, inputs);
  const right = evaluateNode(node.right, inputs);

  switch (node.operator) {
    case "AND":
      return left && right;

    case "OR":
      return left || right;

    case "XOR":
      return left !== right;

    case "NAND":
      return !(left && right);

    case "NOR":
      return !(left || right);

    case "XNOR":
      return left === right;
  }
};

// ================= MAIN TRUTH TABLE GENERATOR =================

export const generateTruthTable = (
  expression: string
): TruthTableResult => {
  const tokens = tokenize(expression);
  const parser = new BooleanParser(tokens);
  const ast = parser.parse();

  const variables = collectVariables(ast);

  if (variables.length === 0) {
    throw new Error(
      "Expression must contain at least one variable (A, B, C, etc.)."
    );
  }

  if (variables.length > MAX_VARIABLES) {
    throw new Error(
      `Maximum ${MAX_VARIABLES} variables are supported.`
    );
  }

  const totalRows = 2 ** variables.length;
  const rows: TruthTableRow[] = [];
  const minterms: number[] = [];
  const maxterms: number[] = [];

  for (let index = 0; index < totalRows; index++) {
    const inputs: Record<string, boolean> = {};

    variables.forEach((variable, variableIndex) => {
      const bitPosition = variables.length - variableIndex - 1;

      inputs[variable] =
        ((index >> bitPosition) & 1) === 1;
    });

    const output = evaluateNode(ast, inputs);

    rows.push({
      inputs,
      output,
    });

    if (output) {
      minterms.push(index);
    } else {
      maxterms.push(index);
    }
  }

  return {
    expression: expression.trim(),
    variables,
    rows,
    trueCount: minterms.length,
    falseCount: maxterms.length,
    minterms,
    maxterms,
  };
};

// ================= VALIDATION =================

export const validateBooleanExpression = (
  expression: string
): { valid: boolean; error?: string } => {
  try {
    generateTruthTable(expression);

    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error:
        error instanceof Error
          ? error.message
          : "Invalid Boolean expression.",
    };
  }
};
