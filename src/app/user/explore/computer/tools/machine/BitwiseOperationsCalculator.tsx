"use client";

import { useState } from "react";
import { Binary, Calculator, Copy, RotateCcw, ArrowRightLeft, Info,} from "lucide-react";

import {
  calculateBitwise,
  BITWISE_OPERATIONS,
  getBitwiseInputBases,
  formatBinaryGroups,
  toBinary32,
  type BitwiseOperation,
  type BitwiseInputBase,
  type BitwiseResult,
} from "../engines/bitwise-operations";

import "./BitwiseOperationsCalculator.scss";

export default function BitwiseOperationsCalculator() {
  const [inputA, setInputA] = useState("12");
  const [inputB, setInputB] = useState("10");
  const [operation, setOperation] = useState<BitwiseOperation>("AND");
  const [base, setBase] = useState<BitwiseInputBase>("decimal");
  const [shiftAmount, setShiftAmount] = useState("1");

  const [result, setResult] = useState<BitwiseResult | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const selectedOperation = BITWISE_OPERATIONS.find(
    (item) => item.value === operation
  )!;

  const handleCalculate = () => {
    try {
      const calculation = calculateBitwise(
        inputA,
        inputB,
        operation,
        base,
        shiftAmount
      );

      setResult(calculation);
      setError("");
      setCopied("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate this operation."
      );
    }
  };

  const handleReset = () => {
    setInputA("12");
    setInputB("10");
    setOperation("AND");
    setBase("decimal");
    setShiftAmount("1");
    setResult(null);
    setError("");
    setCopied("");
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setError("Unable to copy. Check your clipboard permissions.");
    }
  };

  const handleOperationChange = (value: BitwiseOperation) => {
    setOperation(value);
    setResult(null);
    setError("");
  };

  const handleBaseChange = (value: BitwiseInputBase) => {
    setBase(value);
    setResult(null);
    setError("");
  };

  return (
    <div className="bitwise-calculator">
      <section className="bitwise-calculator__card">
        <div className="bitwise-calculator__heading">
          <div className="bitwise-calculator__heading-icon">
            <Calculator size={20} />
          </div>

          <div>
            <h2>Bitwise Operations Calculator</h2>
            <p> Perform 32-bit bitwise operations and inspect the binary result. </p>
          </div>
        </div>

        <div className="bitwise-calculator__form">
          <div className="bitwise-calculator__field">
            <label htmlFor="bitwise-operation">Operation</label>

            <select
              id="bitwise-operation"
              value={operation}
              onChange={(event) =>
                handleOperationChange(
                  event.target.value as BitwiseOperation
                )
              }
            >
              {BITWISE_OPERATIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label} ({item.symbol})
                </option>
              ))}
            </select>

            <span className="bitwise-calculator__hint">
              {selectedOperation.description}
            </span>
          </div>

          <div className="bitwise-calculator__field">
            <label htmlFor="bitwise-base">Input format</label>

            <select
              id="bitwise-base"
              value={base}
              onChange={(event) =>
                handleBaseChange(event.target.value as BitwiseInputBase)
              }
            >
              {getBitwiseInputBases().map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="bitwise-calculator__operands">
            <div className="bitwise-calculator__field">
              <label htmlFor="bitwise-input-a">Operand A</label>

              <input
                id="bitwise-input-a"
                type="text"
                value={inputA}
                onChange={(event) => setInputA(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") handleCalculate();
                }}
                placeholder="Enter first value"
              />
            </div>

            {selectedOperation.requiresSecondOperand && (
              <div className="bitwise-calculator__field">
                <label htmlFor="bitwise-input-b">Operand B</label>

                <input
                  id="bitwise-input-b"
                  type="text"
                  value={inputB}
                  onChange={(event) => setInputB(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleCalculate();
                  }}
                  placeholder="Enter second value"
                />
              </div>
            )}

            {selectedOperation.requiresShiftAmount && (
              <div className="bitwise-calculator__field">
                <label htmlFor="bitwise-shift">Shift positions</label>

                <input
                  id="bitwise-shift"
                  type="number"
                  min="0"
                  max="31"
                  step="1"
                  value={shiftAmount}
                  onChange={(event) => setShiftAmount(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") handleCalculate();
                  }}
                  placeholder="0 to 31"
                />
              </div>
            )}
          </div>

          <div className="bitwise-calculator__actions">
            <button type="button" className="bitwise-calculator__calculate-btn" onClick={handleCalculate}>
              <ArrowRightLeft size={17} />
              Calculate
            </button>

            <button
              type="button"
              className="bitwise-calculator__reset-btn"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          {error && (
            <div className="bitwise-calculator__error">
              {error}
            </div>
          )}
        </div>
      </section>

      {result && (
        <>
          <section className="bitwise-calculator__result-card">
            <div className="bitwise-calculator__result-header">
              <div>
                <span className="bitwise-calculator__eyebrow">
                  OPERATION RESULT
                </span>
                <h3>
                  {result.operation === "NOT"
                    ? `~ ${result.operandA}`
                    : selectedOperation.requiresShiftAmount
                      ? `${result.operandA} ${selectedOperation.symbol} ${result.shiftAmount}`
                      : selectedOperation.requiresSecondOperand
                        ? `${result.operandA} ${selectedOperation.symbol} ${result.operandB}`
                        : selectedOperation.label}
                </h3>
              </div>

              <span className="bitwise-calculator__badge">
                32-bit result
              </span>
            </div>

            <div className="bitwise-calculator__result-main">
              <span>Unsigned decimal result</span>
              <strong>{result.decimalUnsigned}</strong>
              <small>Signed decimal: {result.decimalSigned}</small>
            </div>

            <div className="bitwise-calculator__result-grid">
              <div className="bitwise-calculator__result-item">
                <span>Binary</span>
                <strong>{result.binaryResult}</strong>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.binaryResult, "binary")
                  }
                >
                  <Copy size={14} />
                  {copied === "binary" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="bitwise-calculator__result-item">
                <span>Hexadecimal</span>
                <strong>{result.hexadecimal}</strong>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.hexadecimal, "hexadecimal")
                  }
                >
                  <Copy size={14} />
                  {copied === "hexadecimal" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="bitwise-calculator__result-item">
                <span>Signed decimal</span>
                <strong>{result.decimalSigned}</strong>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.decimalSigned, "signed")
                  }
                >
                  <Copy size={14} />
                  {copied === "signed" ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </section>

          <section className="bitwise-calculator__visual-card">
            <div className="bitwise-calculator__section-heading">
              <div className="bitwise-calculator__heading-icon">
                <Binary size={19} />
              </div>

              <div>
                <h2>Binary Visualization</h2>
                <p>Compare the input and output bit patterns.</p>
              </div>
            </div>

            <div className="bitwise-calculator__binary-row">
              <span>Operand A</span>
              <code>{formatBinaryGroups(result.binaryA)}</code>
            </div>

            {result.binaryB && (
              <div className="bitwise-calculator__binary-row">
                <span>Operand B</span>
                <code>{formatBinaryGroups(result.binaryB)}</code>
              </div>
            )}

            <div className="bitwise-calculator__binary-row bitwise-calculator__binary-row--result">
              <span>Result</span>
              <code>{formatBinaryGroups(result.binaryResult)}</code>
            </div>

            <div className="bitwise-calculator__legend">
              <span>32 bits</span>
              <span>Grouped into 8 blocks of 4 bits</span>
            </div>
          </section>

          <section className="bitwise-calculator__steps-card">
            <div className="bitwise-calculator__section-heading">
              <div className="bitwise-calculator__heading-icon">
                <Info size={19} />
              </div>

              <div>
                <h2>Calculation Steps</h2>
                <p>Understand how the operation was evaluated.</p>
              </div>
            </div>

            <ol className="bitwise-calculator__steps">
              {result.steps.map((step, index) => (
                <li key={`${index}-${step}`}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      <section className="bitwise-calculator__info">
        <Info size={17} />
        <p>
          <strong>32-bit behavior:</strong> Inputs are interpreted as
          32-bit bit patterns. Results are shown as both signed
          (−2³¹ to 2³¹−1) and unsigned (0 to 2³²−1) decimal values.
          Shift amounts must be between 0 and 31.
        </p>
      </section>
    </div>
  );
}