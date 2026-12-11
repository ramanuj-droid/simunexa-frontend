
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  Activity,
  RotateCcw,
  Calculator,
  Zap,
  Clock3,
  TrendingUp,
  TrendingDown,
  Info,
} from "lucide-react";

import {
  calculateRCRL,
  type RCRLInput,
  type RCRLOperation,
  type RCRLResult,
} from "../engines/rc-rl-circuit";

import "./RCRLCircuitCalculator.scss";

const operationOptions: {
  value: RCRLOperation;
  label: string;
  description: string;
  group: "RC Circuit" | "RL Circuit";
}[] = [
  {
    value: "rc-charging",
    label: "Capacitor Charging",
    description: "Voltage increases with time",
    group: "RC Circuit",
  },
  {
    value: "rc-discharging",
    label: "Capacitor Discharging",
    description: "Voltage decreases with time",
    group: "RC Circuit",
  },
  {
    value: "rl-growth",
    label: "Inductor Current Growth",
    description: "Current increases with time",
    group: "RL Circuit",
  },
  {
    value: "rl-decay",
    label: "Inductor Current Decay",
    description: "Current decreases with time",
    group: "RL Circuit",
  },
];

const initialForm: RCRLInput = {
  operation: "rc-charging",
  resistance: 1000,
  capacitance: 0.0001,
  inductance: 0.1,
  supplyVoltage: 12,
  initialVoltage: 12,
  initialCurrent: 1,
  time: 0.1,
};

const formatNumber = (value: number, maximumFractionDigits = 6) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits,
  }).format(value);

const getOperationTitle = (operation: RCRLOperation) =>
  operationOptions.find((item) => item.value === operation)?.label ?? "";

export default function RCRLCircuitCalculator() {
  const [form, setForm] = useState<RCRLInput>({ ...initialForm });
  const [result, setResult] = useState<RCRLResult | null>(null);
  const [error, setError] = useState("");

  const isRC =
    form.operation === "rc-charging" ||
    form.operation === "rc-discharging";

  const isCharging = form.operation === "rc-charging";
  const isGrowth = form.operation === "rl-growth";

  const updateField = <K extends keyof RCRLInput>(
    field: K,
    value: RCRLInput[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setResult(null);
    setError("");
  };

  const handleOperationChange = (operation: RCRLOperation) => {
    setForm((previous) => ({
      ...previous,
      operation,
    }));
    setResult(null);
    setError("");
  };

  const handleCalculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try {
      const calculated = calculateRCRL(form);
      setResult(calculated);
      setError("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error ? err.message : "Unable to calculate the result."
      );
    }
  };

  const handleReset = () => {
    setForm({ ...initialForm });
    setResult(null);
    setError("");
  };

  const renderInput = (
    label: string,
    field: keyof RCRLInput,
    unit: string,
    hint?: string
  ) => (
    <div className="rc-rl__field">
      <label htmlFor={`rc-rl-${field}`}>
        {label}
        {hint && <span>{hint}</span>}
      </label>

      <div className="rc-rl__input-wrap">
        <input
          id={`rc-rl-${field}`}
          type="number"
          min="0"
          step="any"
          value={form[field] ?? ""}
          onChange={(event) =>
            updateField(field, Number(event.target.value))
          }
          required
        />
        <span>{unit}</span>
      </div>
    </div>
  );

  return (
    <div className="rc-rl">
      <div className="rc-rl__intro">
        <div className="rc-rl__intro-icon">
          <Activity size={21} />
        </div>

        <div>
          <h2>RC & RL Circuit Calculator</h2>
          <p>
            Analyze transient response, time constants, capacitor voltage,
            and inductor current.
          </p>
        </div>
      </div>

      <div className="rc-rl__operation-section">
        <div className="rc-rl__section-heading">
          <span>SELECT OPERATION</span>
        </div>

        <div className="rc-rl__operation-grid">
          {operationOptions.map((option) => (
            <button
              type="button"
              key={option.value}
              className={`rc-rl__operation-card ${
                form.operation === option.value
                  ? "rc-rl__operation-card--active"
                  : ""
              }`}
              onClick={() => handleOperationChange(option.value)}
            >
              <span className="rc-rl__operation-icon">
                {option.value.includes("charging") ||
                option.value === "rl-growth" ? (
                  <TrendingUp size={17} />
                ) : (
                  <TrendingDown size={17} />
                )}
              </span>

              <span className="rc-rl__operation-text">
                <strong>{option.label}</strong>
                <small>{option.description}</small>
              </span>

              {form.operation === option.value && (
                <span className="rc-rl__selected-dot" />
              )}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleCalculate}>
        <div className="rc-rl__layout">
          <section className="rc-rl__panel">
            <div className="rc-rl__panel-heading">
              <div>
                <h3>Circuit Parameters</h3>
                <p>Enter your circuit values below.</p>
              </div>
              <Calculator size={19} />
            </div>

            <div className="rc-rl__parameter-tag">
              {isRC ? "RC CIRCUIT PARAMETERS" : "RL CIRCUIT PARAMETERS"}
            </div>

            {renderInput("Resistance", "resistance", "Ω")}

            {isRC ? (
              <>
                {renderInput("Capacitance", "capacitance", "F", "Farads")}

                {isCharging
                  ? renderInput("Supply Voltage", "supplyVoltage", "V")
                  : renderInput(
                      "Initial Capacitor Voltage",
                      "initialVoltage",
                      "V"
                    )}
              </>
            ) : (
              <>
                {renderInput("Inductance", "inductance", "H", "Henrys")}

                {isGrowth
                  ? renderInput("Supply Voltage", "supplyVoltage", "V")
                  : renderInput(
                      "Initial Inductor Current",
                      "initialCurrent",
                      "A"
                    )}
              </>
            )}

            {renderInput("Elapsed Time", "time", "s", "Seconds")}

            {error && (
              <div className="rc-rl__error">
                <Info size={15} />
                <span>{error}</span>
              </div>
            )}

            <div className="rc-rl__actions">
              <button type="submit" className="rc-rl__calculate">
                <Calculator size={15} />
                Calculate Response
              </button>

              <button
                type="button"
                className="rc-rl__reset"
                onClick={handleReset}
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>
          </section>

          <section className="rc-rl__panel">
            <div className="rc-rl__panel-heading">
              <div>
                <h3>Calculation Results</h3>
                <p>Transient response analysis.</p>
              </div>
              <Zap size={19} />
            </div>

            {result ? (
              <div className="rc-rl__results">
                <div className="rc-rl__result-highlight">
                  <span>
                    {isRC ? "Capacitor Voltage" : "Inductor Current"} at{" "}
                    {formatNumber(result.time)} s
                  </span>

                  <strong>
                    {formatNumber(result.responseValue)} {result.unit}
                  </strong>

                  <small>{getOperationTitle(result.operation)}</small>
                </div>

                <div className="rc-rl__result-grid">
                  <div>
                    <span>Time Constant (τ)</span>
                    <strong>{formatNumber(result.timeConstant)} s</strong>
                  </div>

                  <div>
                    <span>Settling Time (5τ)</span>
                    <strong>{formatNumber(result.settlingTime)} s</strong>
                  </div>

                  <div>
                    <span>Initial Value</span>
                    <strong>
                      {formatNumber(result.initialValue)} {result.unit}
                    </strong>
                  </div>

                  <div>
                    <span>Final Value</span>
                    <strong>
                      {formatNumber(result.finalValue)} {result.unit}
                    </strong>
                  </div>

                  <div>
                    <span>Percentage Complete</span>
                    <strong>
                      {formatNumber(result.percentageComplete, 3)}%
                    </strong>
                  </div>

                  <div>
                    <span>Elapsed Time</span>
                    <strong>{formatNumber(result.time)} s</strong>
                  </div>
                </div>

                <div className="rc-rl__progress">
                  <div className="rc-rl__progress-heading">
                    <span>Transient Response Progress</span>
                    <strong>
                      {formatNumber(result.percentageComplete, 2)}%
                    </strong>
                  </div>

                  <div className="rc-rl__progress-track">
                    <div
                      className="rc-rl__progress-fill"
                      style={{
                        width: `${result.percentageComplete}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="rc-rl__formula">
                  <span>Governing Formula</span>
                  <strong>{result.formula}</strong>
                  <p>{result.description}</p>
                </div>

                <div className="rc-rl__formula">
                  <span>Substituted Formula</span>
                  <strong>{result.substitutedFormula}</strong>
                </div>
              </div>
            ) : (
              <div className="rc-rl__empty">
                <div className="rc-rl__empty-icon">
                  <Clock3 size={25} />
                </div>
                <h4>Waiting for Calculation</h4>
                <p>
                  Enter the circuit parameters and calculate to view the
                  transient response and time constant.
                </p>
              </div>
            )}
          </section>
        </div>
      </form>

      <section className="rc-rl__reference">
        <h3>Formula Reference</h3>

        <div className="rc-rl__reference-grid">
          <div>
            <strong>RC Time Constant</strong>
            <span>τ = R × C</span>
          </div>

          <div>
            <strong>RL Time Constant</strong>
            <span>τ = L / R</span>
          </div>

          <div>
            <strong>RC Charging</strong>
            <span>Vc = Vs(1 − e⁻ᵗ/ᴿᶜ)</span>
          </div>

          <div>
            <strong>RC Discharging</strong>
            <span>Vc = V0e⁻ᵗ/ᴿᶜ</span>
          </div>

          <div>
            <strong>RL Current Growth</strong>
            <span>I = (Vs/R)(1 − e⁻ᵗᴿ/ᴸ)</span>
          </div>

          <div>
            <strong>RL Current Decay</strong>
            <span>I = I0e⁻ᵗᴿ/ᴸ</span>
          </div>
        </div>

        <p>
          A first-order RC or RL circuit is generally considered to have
          reached its steady state after approximately five time constants
          (5τ). This is an engineering approximation, not an exact endpoint.
        </p>
      </section>
    </div>
  );
}
