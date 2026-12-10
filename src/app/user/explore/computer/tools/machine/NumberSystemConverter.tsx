
"use client";

import { useState } from "react";
import {  ArrowRightLeft,  Copy,  Check,  RefreshCcw,ArrowRight,} from "lucide-react";

import { convertNumber, getSupportedBases, getBaseName, type NumberBase, type NumberConversionResult,} from "../engines/number-system";

import "./NumberSystemConverter.scss";

const BASE_OPTIONS = getSupportedBases();

export default function NumberSystemConverter() {
  const [input, setInput] = useState("1010");
  const [sourceBase, setSourceBase] = useState<NumberBase>(2);
  const [targetBase, setTargetBase] = useState<NumberBase>(10);

  const [result, setResult] =
    useState<NumberConversionResult | null>(null);

  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const handleConvert = () => {
    try {
      const conversion = convertNumber(
        input,
        sourceBase,
        targetBase
      );

      setResult(conversion);
      setError("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to convert this number."
      );
    }
  };

  const handleSwap = () => {
    setSourceBase(targetBase);
    setTargetBase(sourceBase);
    setResult(null);
    setError("");
  };

  const handleReset = () => {
    setInput("");
    setSourceBase(2);
    setTargetBase(10);
    setResult(null);
    setError("");
    setCopied("");
  };

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);

      window.setTimeout(() => {
        setCopied("");
      }, 1500);
    } catch {
      setError("Unable to copy. Please copy the result manually.");
    }
  };

  return (
    <div className="number-converter">

      {/* INPUT PANEL */}
      <section className="number-converter__panel">
        <div className="number-converter__panel-heading">
          <div>
            <span className="number-converter__eyebrow">
              CONVERSION INPUT
            </span>
            <h2>Enter your number</h2>
          </div>

          <button
            type="button"
            className="number-converter__reset"
            onClick={handleReset}
          >
            <RefreshCcw size={15} />
            Reset
          </button>
        </div>

        <div className="number-converter__field">
          <label htmlFor="number-input">Number</label>

          <input
            id="number-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter a number..."
            autoComplete="off"
          />
        </div>

        <div className="number-converter__base-row">
          <div className="number-converter__field">
            <label htmlFor="source-base">From Base</label>

            <select
              id="source-base"
              value={sourceBase}
              onChange={(e) =>
                setSourceBase(Number(e.target.value) as NumberBase)
              }
            >
              {BASE_OPTIONS.map((base) => (
                <option key={base} value={base}>
                  {getBaseName(base)} (Base {base})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="number-converter__swap"
            onClick={handleSwap}
            aria-label="Swap source and target bases"
          >
            <ArrowRightLeft size={19} />
          </button>

          <div className="number-converter__field">
            <label htmlFor="target-base">To Base</label>

            <select
              id="target-base"
              value={targetBase}
              onChange={(e) =>
                setTargetBase(Number(e.target.value) as NumberBase)
              }
            >
              {BASE_OPTIONS.map((base) => (
                <option key={base} value={base}>
                  {getBaseName(base)} (Base {base})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          className="number-converter__convert"
          onClick={handleConvert}
          disabled={!input.trim()}
        >
          Convert Number
          <ArrowRight size={17} />
        </button>

        {error && (
          <div className="number-converter__error" role="alert">
            {error}
          </div>
        )}
      </section>

      {/* RESULT PANEL */}
      {result && (
        <>
          <section className="number-converter__result">
            <div className="number-converter__result-heading">
              <div>
                <span className="number-converter__eyebrow">
                  CONVERSION RESULT
                </span>
                <h2>Converted Number</h2>
              </div>

              <button
                type="button"
                className="number-converter__copy"
                onClick={() => handleCopy(result.result, "main")}
              >
                {copied === "main" ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
                {copied === "main" ? "Copied" : "Copy Result"}
              </button>
            </div>

            <div className="number-converter__result-value">
              <strong>{result.result}</strong>
              <span>
                Base {result.targetBase} · {getBaseName(result.targetBase)}
              </span>
            </div>

            <div className="number-converter__representations">
              {(
                [
                  ["Binary", result.representations.binary, "binary"],
                  ["Octal", result.representations.octal, "octal"],
                  ["Decimal", result.representations.decimal, "decimal"],
                  [
                    "Hexadecimal",
                    result.representations.hexadecimal,
                    "hexadecimal",
                  ],
                ] as const
              ).map(([label, value, key]) => (
                <div
                  className="number-converter__representation"
                  key={key}
                >
                  <div className="number-converter__representation-top">
                    <span>{label}</span>

                    <button
                      type="button"
                      onClick={() => handleCopy(value, key)}
                      aria-label={`Copy ${label} value`}
                    >
                      {copied === key ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </div>

                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* EXPLANATION */}
          <section className="number-converter__steps">
            <span className="number-converter__eyebrow">
              LEARN THE PROCESS
            </span>
            <h2>Step-by-step conversion</h2>

            <div className="number-converter__step-list">
              {result.steps.map((step, index) => (
                <div
                  className="number-converter__step"
                  key={index}
                >
                  <div className="number-converter__step-number">
                    {index + 1}
                  </div>

                  <div className="number-converter__step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>

                    {step.calculation && (
                      <div className="number-converter__calculation">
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
