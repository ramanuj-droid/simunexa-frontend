
"use client";

import { useState } from "react";
import {
  Activity,
  Calculator,
  RotateCcw,
  Zap,
} from "lucide-react";

import {
  calculateOhmsLaw,
  type OhmsLawResult,
  type OhmsLawVariable,
} from "../engines/ohms-law";

import "./OhmsLawCalculator.scss";

const initialValues = {
  voltage: "",
  current: "",
  resistance: "",
};

const fields: {
  key: OhmsLawVariable;
  label: string;
  symbol: string;
  unit: string;
  placeholder: string;
}[] = [
  {
    key: "voltage",
    label: "Voltage",
    symbol: "V",
    unit: "Volts (V)",
    placeholder: "Enter voltage",
  },
  {
    key: "current",
    label: "Current",
    symbol: "I",
    unit: "Amperes (A)",
    placeholder: "Enter current",
  },
  {
    key: "resistance",
    label: "Resistance",
    symbol: "R",
    unit: "Ohms (Ω)",
    placeholder: "Enter resistance",
  },
];

const formatValue = (value: number) =>
  Number(value.toFixed(6)).toLocaleString("en-IN", {
    maximumFractionDigits: 6,
  });

export default function OhmsLawCalculator() {
  const [values, setValues] = useState(initialValues);
  const [solveFor, setSolveFor] =
    useState<OhmsLawVariable>("voltage");

  const [result, setResult] = useState<OhmsLawResult | null>(null);
  const [error, setError] = useState("");

  const handleChange = (
    key: OhmsLawVariable,
    value: string
  ) => {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));

    setResult(null);
    setError("");
  };

  const handleSolveForChange = (value: OhmsLawVariable) => {
    setSolveFor(value);
    setResult(null);
    setError("");
  };

  const handleCalculate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);

    try {
      const inputValues: {
        voltage?: number;
        current?: number;
        resistance?: number;
      } = {};

      fields.forEach(({ key }) => {
        if (key === solveFor) return;

        const rawValue = values[key].trim();

        if (!rawValue) {
          throw new Error(`Please enter ${key}.`);
        }

        const parsedValue = Number(rawValue);

        if (!Number.isFinite(parsedValue)) {
          throw new Error(`Please enter a valid ${key}.`);
        }

        inputValues[key] = parsedValue;
      });

      const calculation = calculateOhmsLaw({
        ...inputValues,
        solveFor,
      });

      setResult(calculation);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setSolveFor("voltage");
    setResult(null);
    setError("");
  };

  const resultItems = result
    ? [
        {
          label: "Voltage",
          symbol: "V",
          value: `${formatValue(result.voltage)} V`,
          key: "voltage",
        },
        {
          label: "Current",
          symbol: "I",
          value: `${formatValue(result.current)} A`,
          key: "current",
        },
        {
          label: "Resistance",
          symbol: "R",
          value: `${formatValue(result.resistance)} Ω`,
          key: "resistance",
        },
        {
          label: "Power",
          symbol: "P",
          value: `${formatValue(result.power)} W`,
          key: "power",
        },
      ]
    : [];

  return (
    <div className="ohms-law">
      <div className="ohms-law__intro">
        <div className="ohms-law__intro-icon">
          <Zap size={23} />
        </div>

        <div>
          <h2>Ohm&apos;s Law Calculator</h2>
          <p>
            Calculate voltage, current, resistance, and power
            using Ohm&apos;s Law.
          </p>
        </div>
      </div>

      <div className="ohms-law__grid">
        <form
          className="ohms-law__panel"
          onSubmit={handleCalculate}
        >
          <div className="ohms-law__panel-heading">
            <div>
              <h3>Input Parameters</h3>
              <p>Enter two known electrical values.</p>
            </div>

            <Calculator size={20} />
          </div>

          <div className="ohms-law__solve">
            <label htmlFor="ohms-solve-for">
              Calculate unknown value
            </label>

            <select
              id="ohms-solve-for"
              value={solveFor}
              onChange={(event) =>
                handleSolveForChange(
                  event.target.value as OhmsLawVariable
                )
              }
            >
              <option value="voltage">Voltage (V)</option>
              <option value="current">Current (I)</option>
              <option value="resistance">Resistance (R)</option>
            </select>
          </div>

          <div className="ohms-law__fields">
            {fields.map((field) => {
              const isCalculated = field.key === solveFor;

              return (
                <div
                  className={`ohms-law__field ${
                    isCalculated ? "ohms-law__field--disabled" : ""
                  }`}
                  key={field.key}
                >
                  <div className="ohms-law__field-label">
                    <label htmlFor={`ohms-${field.key}`}>
                      {field.label}
                    </label>

                    <span>{field.unit}</span>
                  </div>

                  <div className="ohms-law__input-wrap">
                    <span className="ohms-law__symbol">
                      {field.symbol}
                    </span>

                    <input
                      id={`ohms-${field.key}`}
                      type="number"
                      min="0"
                      step="any"
                      placeholder={
                        isCalculated
                          ? "Calculated automatically"
                          : field.placeholder
                      }
                      value={
                        isCalculated ? "" : values[field.key]
                      }
                      disabled={isCalculated}
                      onChange={(event) =>
                        handleChange(field.key, event.target.value)
                      }
                    />

                    {isCalculated && (
                      <span className="ohms-law__auto">
                        AUTO
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {error && (
            <div className="ohms-law__error" role="alert">
              {error}
            </div>
          )}

          <div className="ohms-law__actions">
            <button
              type="submit"
              className="ohms-law__calculate"
            >
              <Calculator size={17} />
              Calculate
            </button>

            <button
              type="button"
              className="ohms-law__reset"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </form>

        <section className="ohms-law__panel ohms-law__results">
          <div className="ohms-law__panel-heading">
            <div>
              <h3>Calculation Results</h3>
              <p>Your calculated electrical values.</p>
            </div>

            <Activity size={20} />
          </div>

          {result ? (
            <>
              <div className="ohms-law__result-grid">
                {resultItems.map((item) => (
                  <div
                    className={`ohms-law__result-card ${
                      item.key === solveFor
                        ? "ohms-law__result-card--highlight"
                        : ""
                    }`}
                    key={item.key}
                  >
                    <span className="ohms-law__result-symbol">
                      {item.symbol}
                    </span>

                    <span className="ohms-law__result-label">
                      {item.label}
                    </span>

                    <strong>{item.value}</strong>

                    {item.key === solveFor && (
                      <small>Calculated value</small>
                    )}
                  </div>
                ))}
              </div>

              <div className="ohms-law__formula">
                <span>Formula used</span>
                <strong>{result.formula}</strong>
                <p>
                  Power = Voltage × Current
                </p>
              </div>
            </>
          ) : (
            <div className="ohms-law__empty">
              <div className="ohms-law__empty-icon">
                <Activity size={27} />
              </div>

              <h4>Waiting for calculation</h4>

              <p>
                Enter two known values and click Calculate
                to see your results here.
              </p>
            </div>
          )}
        </section>
      </div>

      <section className="ohms-law__reference">
        <h3>Ohm&apos;s Law Reference</h3>

        <div className="ohms-law__reference-grid">
          <div>
            <strong>Voltage</strong>
            <span>V = I × R</span>
          </div>

          <div>
            <strong>Current</strong>
            <span>I = V / R</span>
          </div>

          <div>
            <strong>Resistance</strong>
            <span>R = V / I</span>
          </div>

          <div>
            <strong>Power</strong>
            <span>P = V × I</span>
          </div>
        </div>

        <p>
          Assumption: This calculator uses basic DC circuit
          relationships and ideal component values.
        </p>
      </section>
    </div>
  );
}
