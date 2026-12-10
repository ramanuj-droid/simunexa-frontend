"use client";

import { useState } from "react";
import { Copy, Check, RefreshCcw, Calculator,} from "lucide-react";

import {
  calculateBinary,
  getBinaryOperations,
  type BinaryOperation,
  type BinaryArithmeticResult,
} from "../engines/binary-arithmetic";

import "./BACalculator.scss";

const operations = getBinaryOperations();

export default function BACalculator() {
  const [firstNumber, setFirstNumber] = useState("1010");
  const [secondNumber, setSecondNumber] = useState("0101");
  const [operation, setOperation] = useState<BinaryOperation>("add");

  const [result, setResult] =
    useState<BinaryArithmeticResult | null>(null);

  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const handleCalculate = () => {
    try {
      const calculation = calculateBinary(
        firstNumber,
        secondNumber,
        operation
      );

      setResult(calculation);
      setError("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to perform binary calculation."
      );
    }
  };

  const handleReset = () => {
    setFirstNumber("");
    setSecondNumber("");
    setOperation("add");
    setResult(null);
    setError("");
    setCopied("");
  };

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);

      window.setTimeout(() => setCopied(""), 1500);
    } catch {
      setError("Unable to copy the result.");
    }
  };

  return (
    <div className="ba-calculator">

      {/* INPUT PANEL */}
      <section className="ba-calculator__panel">
        <div className="ba-calculator__heading">
          <div>
            <span className="ba-calculator__eyebrow">
              BINARY ARITHMETIC
            </span>
            <h2>Binary Calculator</h2>
            <p>Perform arithmetic operations using binary numbers.</p>
          </div>

          <button
            type="button"
            className="ba-calculator__reset"
            onClick={handleReset}
          >
            <RefreshCcw size={15} />
            Reset
          </button>
        </div>

        <div className="ba-calculator__inputs">
          <div className="ba-calculator__field">
            <label htmlFor="binary-first">First Binary Number</label>
            <input
              id="binary-first"
              type="text"
              value={firstNumber}
              onChange={(e) => setFirstNumber(e.target.value)}
              placeholder="Example: 1010"
              autoComplete="off"
            />
          </div>

          <div className="ba-calculator__operation">
            <label htmlFor="binary-operation">Operation</label>
            <select
              id="binary-operation"
              value={operation}
              onChange={(e) =>
                setOperation(e.target.value as BinaryOperation)
              }
            >
              {operations.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label} ({item.symbol})
                </option>
              ))}
            </select>
          </div>

          <div className="ba-calculator__field">
            <label htmlFor="binary-second">Second Binary Number</label>
            <input
              id="binary-second"
              type="text"
              value={secondNumber}
              onChange={(e) => setSecondNumber(e.target.value)}
              placeholder="Example: 0101"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="ba-calculator__preview">
          <span>Expression Preview</span>
          <strong>
            {firstNumber || "?"}{" "}
            {operations.find((item) => item.value === operation)?.symbol}{" "}
            {secondNumber || "?"}
          </strong>
          <small>Binary (Base 2)</small>
        </div>

        <button
          type="button"
          className="ba-calculator__calculate"
          onClick={handleCalculate}
          disabled={!firstNumber.trim() || !secondNumber.trim()}
        >
          <Calculator size={17} />
          Calculate Result
        </button>

        {error && (
          <div className="ba-calculator__error" role="alert">
            {error}
          </div>
        )}
      </section>

      {/* RESULT */}
      {result && (
        <>
          <section className="ba-calculator__result">
            <div className="ba-calculator__result-heading">
              <div>
                <span className="ba-calculator__eyebrow">
                  CALCULATION OUTPUT
                </span>
                <h2>Result</h2>
              </div>

              <button
                type="button"
                className="ba-calculator__copy"
                onClick={() => handleCopy(result.binaryResult, "result")}
              >
                {copied === "result" ? (
                  <Check size={15} />
                ) : (
                  <Copy size={15} />
                )}
                {copied === "result" ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="ba-calculator__result-box">
              <span>Binary Result</span>
              <strong>{result.binaryResult}</strong>
              <small>Base 2</small>
            </div>

            <div className="ba-calculator__result-grid">
              <div>
                <span>Decimal Result</span>
                <strong>{result.decimalResult}</strong>
              </div>

              {result.remainder !== undefined && (
                <div>
                  <span>Binary Remainder</span>
                  <strong>{result.remainder}</strong>
                </div>
              )}
            </div>
          </section>

          {/* STEP-BY-STEP EXPLANATION */}
          <section className="ba-calculator__steps">
            <span className="ba-calculator__eyebrow">
              LEARN THE PROCESS
            </span>
            <h2>Step-by-step calculation</h2>

            <div className="ba-calculator__step-list">
              {result.steps.map((step, index) => (
                <div
                  className="ba-calculator__step"
                  key={index}
                >
                  <div className="ba-calculator__step-number">
                    {index + 1}
                  </div>

                  <div className="ba-calculator__step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>

                    {step.calculation && (
                      <div className="ba-calculator__calculation">
                        {step.calculation}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
