"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Activity, Plus, Trash2, RotateCcw, Calculator, Zap, Gauge,} from "lucide-react";

import { calculateSeriesParallelCircuit, type CircuitType, type SeriesParallelResult,} from "../engines/series-parallel-circuit";

import "./SeriesParallelCircuitCalculator.scss";
interface ResistorInput {
  id: number;
  resistance: string;
}

const initialResistors: ResistorInput[] = [
  { id: 1, resistance: "100" },
  { id: 2, resistance: "200" },
];

const formatValue = (value: number, decimals = 4) =>
  Number(value.toFixed(decimals)).toLocaleString("en-IN", {
    maximumFractionDigits: decimals,
  });

export default function SeriesParallelCircuitCalculator() {
  const [circuitType, setCircuitType] =
    useState<CircuitType>("series");

  const [supplyVoltage, setSupplyVoltage] = useState("12");

  const [resistors, setResistors] =
    useState<ResistorInput[]>(initialResistors);

  const [result, setResult] =
    useState<SeriesParallelResult | null>(null);

  const [error, setError] = useState("");

  const addResistor = () => {
    if (resistors.length >= 10) {
      setError("Maximum 10 resistors are allowed.");
      return;
    }

    const nextId =
      Math.max(0, ...resistors.map((resistor) => resistor.id)) + 1;

    setResistors((previous) => [
      ...previous,
      { id: nextId, resistance: "" },
    ]);

    setResult(null);
    setError("");
  };

  const removeResistor = (id: number) => {
    if (resistors.length <= 2) {
      setError("A minimum of two resistors is required.");
      return;
    }

    setResistors((previous) =>
      previous.filter((resistor) => resistor.id !== id)
    );

    setResult(null);
    setError("");
  };

  const updateResistor = (id: number, value: string) => {
    setResistors((previous) =>
      previous.map((resistor) =>
        resistor.id === id
          ? { ...resistor, resistance: value }
          : resistor
      )
    );

    setResult(null);
    setError("");
  };

  const handleCircuitChange = (type: CircuitType) => {
    setCircuitType(type);
    setResult(null);
    setError("");
  };

  const handleCalculate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setResult(null);

    try {
      const voltage = Number(supplyVoltage);

      if (supplyVoltage.trim() === "" || !Number.isFinite(voltage)) {
        throw new Error("Please enter a valid supply voltage.");
      }

      const parsedResistors = resistors.map((resistor, index) => {
        if (resistor.resistance.trim() === "") {
          throw new Error(
            `Please enter the resistance for Resistor ${index + 1}.`
          );
        }

        const resistance = Number(resistor.resistance);

        if (!Number.isFinite(resistance) || resistance <= 0) {
          throw new Error(
            `Resistor ${index + 1} must have a value greater than zero.`
          );
        }

        return {
          id: resistor.id,
          resistance,
        };
      });

      const calculation = calculateSeriesParallelCircuit({
        circuitType,
        supplyVoltage: voltage,
        resistors: parsedResistors,
      });

      setResult(calculation);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate the circuit."
      );
    }
  };

  const handleReset = () => {
    setCircuitType("series");
    setSupplyVoltage("12");
    setResistors(initialResistors);
    setResult(null);
    setError("");
  };

  return (
    <div className="series-parallel">
      <div className="series-parallel__intro">
        <div className="series-parallel__intro-icon">
          <Activity size={23} />
        </div>

        <div>
          <h2>Series & Parallel Circuit Calculator</h2>
          <p>
            Analyze resistor networks and calculate equivalent
            resistance, voltage, current, and power.
          </p>
        </div>
      </div>

      <div className="series-parallel__layout">
        <form
          className="series-parallel__panel"
          onSubmit={handleCalculate}
        >
          <div className="series-parallel__panel-heading">
            <div>
              <h3>Circuit Configuration</h3>
              <p>Configure your electrical circuit.</p>
            </div>

            <Zap size={20} />
          </div>

          <div className="series-parallel__type-selector">
            <button
              type="button"
              className={
                circuitType === "series"
                  ? "series-parallel__type-button series-parallel__type-button--active"
                  : "series-parallel__type-button"
              }
              onClick={() => handleCircuitChange("series")}
            >
              <span className="series-parallel__circuit-icon">
                <svg viewBox="0 0 100 35" aria-hidden="true">
                  <path d="M5 17 H25 L30 7 L40 27 L50 7 L60 27 L70 7 L75 17 H95" />
                </svg>
              </span>
              <strong>Series Circuit</strong>
              <small>Same current through all resistors</small>
            </button>

            <button
              type="button"
              className={
                circuitType === "parallel"
                  ? "series-parallel__type-button series-parallel__type-button--active"
                  : "series-parallel__type-button"
              }
              onClick={() => handleCircuitChange("parallel")}
            >
              <span className="series-parallel__circuit-icon">
                <svg viewBox="0 0 100 35" aria-hidden="true">
                  <path d="M5 17 H20 V5 H35 L40 1 L45 9 L50 1 L55 9 L60 5 H80 V17 H95 M20 17 V30 H35 L40 26 L45 34 L50 26 L55 34 L60 30 H80 V17" />
                </svg>
              </span>
              <strong>Parallel Circuit</strong>
              <small>Same voltage across each branch</small>
            </button>
          </div>

          <div className="series-parallel__field">
            <label htmlFor="supply-voltage">
              Supply Voltage
              <span>Volts (V)</span>
            </label>

            <div className="series-parallel__input-wrap">
              <Zap size={16} />
              <input
                id="supply-voltage"
                type="number"
                min="0"
                step="any"
                value={supplyVoltage}
                onChange={(event) => {
                  setSupplyVoltage(event.target.value);
                  setResult(null);
                  setError("");
                }}
                placeholder="Enter supply voltage"
              />
              <span>V</span>
            </div>
          </div>

          <div className="series-parallel__resistor-heading">
            <div>
              <h3>Resistor Values</h3>
              <p>Add at least two resistors.</p>
            </div>

            <span>{resistors.length}/10</span>
          </div>

          <div className="series-parallel__resistors">
            {resistors.map((resistor, index) => (
              <div
                className="series-parallel__resistor-row"
                key={resistor.id}
              >
                <div className="series-parallel__resistor-number">
                  R{index + 1}
                </div>

                <div className="series-parallel__resistor-input">
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={resistor.resistance}
                    onChange={(event) =>
                      updateResistor(
                        resistor.id,
                        event.target.value
                      )
                    }
                    placeholder="Resistance"
                    aria-label={`Resistor ${index + 1} resistance`}
                  />
                  <span>Ω</span>
                </div>

                <button
                  type="button"
                  className="series-parallel__remove"
                  onClick={() => removeResistor(resistor.id)}
                  disabled={resistors.length <= 2}
                  aria-label={`Remove resistor ${index + 1}`}
                  title="Remove resistor"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="series-parallel__add"
            onClick={addResistor}
            disabled={resistors.length >= 10}
          >
            <Plus size={16} />
            Add Resistor
          </button>

          {error && (
            <div className="series-parallel__error" role="alert">
              {error}
            </div>
          )}

          <div className="series-parallel__actions">
            <button
              type="submit"
              className="series-parallel__calculate"
            >
              <Calculator size={17} />
              Calculate Circuit
            </button>

            <button
              type="button"
              className="series-parallel__reset"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </form>

        <section className="series-parallel__panel series-parallel__results">
          <div className="series-parallel__panel-heading">
            <div>
              <h3>Circuit Analysis</h3>
              <p>Calculated electrical parameters.</p>
            </div>

            <Gauge size={20} />
          </div>

          {result ? (
            <>
              <div className="series-parallel__summary">
                <span>Equivalent Resistance</span>
                <strong>
                  {formatValue(result.equivalentResistance)} Ω
                </strong>
                <small>
                  {result.circuitType === "series"
                    ? "Series configuration"
                    : "Parallel configuration"}
                </small>
              </div>

              <div className="series-parallel__metrics">
                <div>
                  <span>Total Voltage</span>
                  <strong>
                    {formatValue(result.totalVoltage)} V
                  </strong>
                </div>

                <div>
                  <span>Total Current</span>
                  <strong>
                    {formatValue(result.totalCurrent)} A
                  </strong>
                </div>

                <div>
                  <span>Total Power</span>
                  <strong>
                    {formatValue(result.totalPower)} W
                  </strong>
                </div>
              </div>

              <div className="series-parallel__table-heading">
                <h4>Individual Resistor Analysis</h4>
              </div>

              <div className="series-parallel__table-wrap">
                <table className="series-parallel__table">
                  <thead>
                    <tr>
                      <th>Resistor</th>
                      <th>Resistance</th>
                      <th>Voltage</th>
                      <th>Current</th>
                      <th>Power</th>
                    </tr>
                  </thead>

                  <tbody>
                    {result.resistors.map((resistor, index) => (
                      <tr key={resistor.id}>
                        <td>R{index + 1}</td>
                        <td>{formatValue(resistor.resistance)} Ω</td>
                        <td>{formatValue(resistor.voltage)} V</td>
                        <td>{formatValue(resistor.current)} A</td>
                        <td>{formatValue(resistor.power)} W</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="series-parallel__formula">
                <span>Formula used</span>
                <strong>{result.formula}</strong>
                <p>
                  Total Power = Supply Voltage × Total Current
                </p>
              </div>
            </>
          ) : (
            <div className="series-parallel__empty">
              <div className="series-parallel__empty-icon">
                <Activity size={27} />
              </div>

              <h4>Waiting for circuit analysis</h4>

              <p>
                Select a circuit type, enter the supply voltage
                and resistor values, then calculate your circuit.
              </p>
            </div>
          )}
        </section>
      </div>

      <section className="series-parallel__reference">
        <h3>Electrical Circuit Reference</h3>

        <div className="series-parallel__reference-grid">
          <div>
            <strong>Series Resistance</strong>
            <span>Rₑq = R₁ + R₂ + ...</span>
          </div>

          <div>
            <strong>Parallel Resistance</strong>
            <span>1/Rₑq = 1/R₁ + 1/R₂ + ...</span>
          </div>

          <div>
            <strong>Ohm&apos;s Law</strong>
            <span>V = I × R</span>
          </div>

          <div>
            <strong>Electrical Power</strong>
            <span>P = V × I</span>
          </div>
        </div>

        <p>
          Assumption: Ideal DC voltage source and ideal resistors.
          Wire resistance and component tolerances are ignored.
        </p>
      </section>
    </div>
  );
}

