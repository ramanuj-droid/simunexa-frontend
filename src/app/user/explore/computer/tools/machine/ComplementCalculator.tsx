"use client";

import { useState } from "react";
import { Copy, Check, RefreshCcw, Calculator,} from "lucide-react";

import { calculateComplement, BIT_WIDTH_OPTIONS, type BitWidth, type ComplementType, type ComplementResult,} from "../engines/complement";

import "./ComplementCalculator.scss";

export default function ComplementCalculator() {
  const [input, setInput] = useState("1010");
  const [bitWidth, setBitWidth] = useState<BitWidth>(8);
  const [selectedType, setSelectedType] =
    useState<ComplementType>("twos");

  const [result, setResult] =
    useState<ComplementResult | null>(null);

  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const handleCalculate = () => {
    try {
      const calculation = calculateComplement(
        input,
        bitWidth,
        selectedType
      );

      setResult(calculation);
      setError("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate complement."
      );
    }
  };

  const handleReset = () => {
    setInput("");
    setBitWidth(8);
    setSelectedType("twos");
    setResult(null);
    setError("");
    setCopied("");
  };

  const handleCopy = async (
    value: string,
    key: string
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(""), 1500);
    } catch {
      setError("Unable to copy the result.");
    }
  };

  return (
    <div className="complement-calculator">

      {/* INPUT PANEL */}
      <section className="complement-calculator__panel">
        <div className="complement-calculator__heading">
          <div>
            <span className="complement-calculator__eyebrow">
              DIGITAL SYSTEMS
            </span>
            <h2>Complement Calculator</h2>
            <p>
              Calculate 1's and 2's complement using
              fixed-width binary representation.
            </p>
          </div>

          <button
            type="button"
            className="complement-calculator__reset"
            onClick={handleReset}
          >
            <RefreshCcw size={15} />
            Reset
          </button>
        </div>

        <div className="complement-calculator__field">
          <label htmlFor="complement-input">
            Binary Number
          </label>

          <input
            id="complement-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Example: 1010"
            autoComplete="off"
          />

          <small>
            Enter binary digits only (0 and 1).
          </small>
        </div>

        <div className="complement-calculator__options">
          <div className="complement-calculator__field">
            <label htmlFor="complement-width">
              Bit Width
            </label>

            <select
              id="complement-width"
              value={bitWidth}
              onChange={(e) => {
                setBitWidth(Number(e.target.value) as BitWidth);
                setResult(null);
              }}
            >
              {BIT_WIDTH_OPTIONS.map((width) => (
                <option key={width} value={width}>
                  {width}-bit
                </option>
              ))}
            </select>
          </div>

          <div className="complement-calculator__field">
            <label htmlFor="complement-type">
              Complement Type
            </label>

            <select
              id="complement-type"
              value={selectedType}
              onChange={(e) => {
                setSelectedType(
                  e.target.value as ComplementType
                );
                setResult(null);
              }}
            >
              <option value="ones">1's Complement</option>
              <option value="twos">2's Complement</option>
            </select>
          </div>
        </div>

        <div className="complement-calculator__preview">
          <span>Input Representation</span>
          <strong>
            {input || "Enter a binary number"}
          </strong>
          <small>{bitWidth}-bit representation</small>
        </div>

        <button
          type="button"
          className="complement-calculator__calculate"
          onClick={handleCalculate}
          disabled={!input.trim()}
        >
          <Calculator size={17} />
          Calculate Complement
        </button>

        {error && (
          <div
            className="complement-calculator__error"
            role="alert"
          >
            {error}
          </div>
        )}
      </section>

      {/* RESULT PANEL */}
      {result && (
        <>
          <section className="complement-calculator__result">
            <div className="complement-calculator__result-heading">
              <div>
                <span className="complement-calculator__eyebrow">
                  CALCULATION OUTPUT
                </span>
                <h2>Complement Results</h2>
              </div>

              <button
                type="button"
                className="complement-calculator__copy"
                onClick={() =>
                  handleCopy(result.selectedResult, "selected")
                }
              >
                {copied === "selected" ? (
                  <Check size={15} />
                ) : (
                  <Copy size={15} />
                )}
                {copied === "selected" ? "Copied" : "Copy Result"}
              </button>
            </div>

            <div className="complement-calculator__selected">
              <span>
                Selected {selectedType === "ones" ? "1's" : "2's"} Complement
              </span>
              <strong>{result.selectedResult}</strong>
              <small>{bitWidth}-bit binary representation</small>
            </div>

            <div className="complement-calculator__result-grid">
              <div>
                <span>Original Number</span>
                <strong>{result.originalBits}</strong>
                <small>
                  Signed decimal: {result.originalDecimal}
                </small>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.originalBits, "original")
                  }
                  aria-label="Copy original number"
                >
                  {copied === "original" ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div>
                <span>1's Complement</span>
                <strong>{result.onesComplement}</strong>
                <small>
                  Signed decimal: {result.onesDecimal}
                </small>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.onesComplement, "ones")
                  }
                  aria-label="Copy one's complement"
                >
                  {copied === "ones" ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>

              <div>
                <span>2's Complement</span>
                <strong>{result.twosComplement}</strong>
                <small>
                  Signed decimal: {result.twosDecimal}
                </small>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(result.twosComplement, "twos")
                  }
                  aria-label="Copy two's complement"
                >
                  {copied === "twos" ? (
                    <Check size={14} />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
            </div>

            {result.carryOutDiscarded && (
              <div className="complement-calculator__notice">
                Carry-out generated during the 2's complement
                addition was discarded because of the selected
                fixed bit width. This is not signed overflow.
              </div>
            )}
          </section>

          {/* EXPLANATION */}
          <section className="complement-calculator__steps">
            <span className="complement-calculator__eyebrow">
              LEARN THE PROCESS
            </span>
            <h2>Step-by-step explanation</h2>

            <div className="complement-calculator__step-list">
              {result.steps.map((step, index) => (
                <div
                  className="complement-calculator__step"
                  key={index}
                >
                  <div className="complement-calculator__step-number">
                    {index + 1}
                  </div>

                  <div className="complement-calculator__step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>

                    {step.calculation && (
                      <div className="complement-calculator__calculation">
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