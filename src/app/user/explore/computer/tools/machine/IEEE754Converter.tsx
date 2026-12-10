"use client";

import { useState } from "react";
import { ArrowRightLeft, Copy, RotateCcw, Cpu, Binary, Info,} from "lucide-react";

import {
  convertToIEEE754,
  formatIEEEValue,
  IEEE_PRECISION_OPTIONS,
  type IEEPrecision,
  type IEEE754Result,
} from "../engines/ieee754";

import "./IEEE754Converter.scss";

export default function IEEE754Converter() {
  const [input, setInput] = useState("10.5");
  const [precision, setPrecision] = useState<IEEPrecision>("single");
  const [result, setResult] = useState<IEEE754Result | null>(null);
  const [error, setError] = useState("");

  const handleConvert = () => {
    try {
      const conversion = convertToIEEE754(input, precision);
      setResult(conversion);
      setError("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to convert this value."
      );
    }
  };

  const handleReset = () => { setInput("10.5"); setPrecision("single"); setResult(null); setError("");
  };

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      setError("Unable to copy. Please check clipboard permissions.");
    }
  };

  const handlePrecisionChange = (value: IEEPrecision) => {
    setPrecision(value);
    setResult(null);
    setError("");
  };

  return (
    <div className="ieee-converter">
      <section className="ieee-converter__input-card">
        <div className="ieee-converter__section-heading">
          <div className="ieee-converter__heading-icon">
            <Cpu size={19} />
          </div>
          <div>
            <h2>IEEE 754 Converter</h2>
            <p>Convert decimal values into floating-point representation.</p>
          </div>
        </div>

        <div className="ieee-converter__form">
          <div className="ieee-converter__field">
            <label htmlFor="ieee-value">Decimal value</label>

            <input
              id="ieee-value"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleConvert();
              }}
              placeholder="Enter a decimal value"
            />

            <span className="ieee-converter__hint">
              Examples: 10.5, -25.75, 0.125, Infinity, -Infinity, NaN
            </span>
          </div>

          <div className="ieee-converter__field">
            <label htmlFor="ieee-precision">Precision format</label>

            <select
              id="ieee-precision"
              value={precision}
              onChange={(event) =>
                handlePrecisionChange(event.target.value as IEEPrecision)
              }
            >
              {IEEE_PRECISION_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="ieee-converter__actions">
            <button type="button"
              className="ieee-converter__convert-btn"
              onClick={handleConvert} >
              <ArrowRightLeft size={17} />
              Convert
            </button>

            <button type="button"
              className="ieee-converter__reset-btn"
              onClick={handleReset} >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          {error && (
            <div className="ieee-converter__error">
              {error}
            </div>
          )}
        </div>
      </section>

      {result && (
        <>
          <section className="ieee-converter__result-card">
            <div className="ieee-converter__result-header">
              <div>
                <span className="ieee-converter__eyebrow">
                  CONVERSION RESULT
                </span>
                <h3>{result.config.label}</h3>
              </div>

              <span className="ieee-converter__classification">
                {result.classification}
              </span>
            </div>

            <div className="ieee-converter__summary-grid">
              <div className="ieee-converter__summary-item">
                <span>Input value</span>
                <strong>{formatIEEEValue(result.value)}</strong>
              </div>

              <div className="ieee-converter__summary-item">
                <span>Decoded value</span>
                <strong>{formatIEEEValue(result.decodedValue)}</strong>
              </div>

              <div className="ieee-converter__summary-item">
                <span>Total bits</span>
                <strong>{result.config.totalBits}</strong>
              </div>

              <div className="ieee-converter__summary-item">
                <span>Hexadecimal</span>
                <strong>{result.hexadecimal}</strong>
              </div>
            </div>

            <div className="ieee-converter__binary-section">
              <div className="ieee-converter__binary-heading">
                <div>
                  <Binary size={18} />
                  <h4>IEEE 754 Binary Representation</h4>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(result.bits)}
                  aria-label="Copy binary representation">
                  <Copy size={15} />
                  Copy bits
                </button>
              </div>

              <div className="ieee-converter__bit-display">
                <div className="ieee-converter__bit-group ieee-converter__bit-group--sign">
                  <span>Sign</span>
                  <strong>{result.signBit}</strong>
                  <small>1 bit</small>
                </div>

                <div className="ieee-converter__bit-group ieee-converter__bit-group--exponent">
                  <span>Exponent</span>
                  <strong>{result.exponentBits}</strong>
                  <small>{result.config.exponentBits} bits</small>
                </div>

                <div className="ieee-converter__bit-group ieee-converter__bit-group--fraction">
                  <span>Fraction / Mantissa</span>
                  <strong>{result.fractionBits}</strong>
                  <small>{result.config.fractionBits} bits</small>
                </div>
              </div>

              <div className="ieee-converter__full-bits">
                <span>Complete bit sequence</span>
                <code>{result.bits}</code>
                <button
                  type="button"
                  onClick={() => handleCopy(result.groupedBits)}
                  aria-label="Copy grouped bits"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
          </section>

          <section className="ieee-converter__details-card">
            <div className="ieee-converter__section-heading">
              <div className="ieee-converter__heading-icon">
                <Info size={19} />
              </div>

              <div>
                <h2>Bit-Level Analysis</h2>
                <p>Understand how each section represents the value.</p>
              </div>
            </div>

            <div className="ieee-converter__details-grid">
              <div className="ieee-converter__detail">
                <span>Sign bit</span>
                <strong>{result.signBit}</strong>
                <p> {result.signBit === "1" ? "Negative number" : "Positive number"} </p>
              </div>

              <div className="ieee-converter__detail">
                <span>Biased exponent</span>
                <strong>{result.biasedExponent}</strong>
                <p>Stored exponent value</p>
              </div>

              <div className="ieee-converter__detail">
                <span>Exponent bias</span>
                <strong>{result.config.bias}</strong>
                <p>Bias used by this format</p>
              </div>

              <div className="ieee-converter__detail">
                <span>Unbiased exponent</span>
                <strong>
                  {result.unbiasedExponent === null ? "N/A" : result.unbiasedExponent}
                </strong>
                <p>Actual exponent, where applicable</p>
              </div>

              <div className="ieee-converter__detail ieee-converter__detail--wide">
                <span>Significand</span>
                <strong>{result.significand}</strong>
                <p>
                  {result.classification === "Normal"
                    ? "Includes the implicit leading 1." : result.classification === "Subnormal"
                      ? "Uses a leading 0 for subnormal representation." : "Not applicable for this classification."}
                </p>
              </div>
            </div>
          </section>

          <section className="ieee-converter__steps-card">
            <div className="ieee-converter__section-heading">
              <div className="ieee-converter__heading-icon">
                <Binary size={19} />
              </div>

              <div>
                <h2>Conversion Steps</h2>
                <p>Technical breakdown of the generated representation.</p>
              </div>
            </div>

            <ol className="ieee-converter__steps">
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
    </div>
  );
}