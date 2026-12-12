
"use client";

import { useMemo, useState } from "react";
import {
  Zap,
  RotateCcw,
  Activity,
  CheckCircle2,
  AlertTriangle,
  Calculator,
} from "lucide-react";

import {
  calculateZenerRegulator,
  type ZenerRegulatorInput,
} from "../engines/zener-diode-regulator";

import "./ZenerDiodeRegulatorCalculator.scss";

const initialValues = {
  inputVoltage: "12",
  zenerVoltage: "5.1",
  seriesResistance: "330",
  loadResistance: "1000",
  minimumZenerCurrent: "5",
  maximumZenerPower: "500",
};

const fields = [
  {
    name: "inputVoltage",
    label: "Input Supply Voltage",
    symbol: "Vin",
    unit: "V",
    required: true,
  },
  {
    name: "zenerVoltage",
    label: "Zener Voltage",
    symbol: "Vz",
    unit: "V",
    required: true,
  },
  {
    name: "seriesResistance",
    label: "Series Resistance",
    symbol: "Rs",
    unit: "Ω",
    required: true,
  },
  {
    name: "loadResistance",
    label: "Load Resistance",
    symbol: "RL",
    unit: "Ω",
    required: true,
  },
  {
    name: "minimumZenerCurrent",
    label: "Minimum Zener Current",
    symbol: "Iz(min)",
    unit: "mA",
    required: false,
  },
  {
    name: "maximumZenerPower",
    label: "Maximum Zener Power",
    symbol: "Pz(max)",
    unit: "mW",
    required: false,
  },
] as const;

const formatNumber = (value: number, digits = 4) =>
  Number(value.toPrecision(digits)).toLocaleString("en-US", {
    maximumFractionDigits: digits,
  });

export default function ZenerDiodeRegulatorCalculator() {
  const [values, setValues] = useState(initialValues);

  const parsedInput = useMemo<ZenerRegulatorInput | null>(() => {
    const required = [
      values.inputVoltage,
      values.zenerVoltage,
      values.seriesResistance,
      values.loadResistance,
    ];

    if (required.some((value) => value.trim() === "")) {
      return null;
    }

    const optionalMin = values.minimumZenerCurrent.trim();
    const optionalPower = values.maximumZenerPower.trim();

    return {
      inputVoltage: Number(values.inputVoltage),
      zenerVoltage: Number(values.zenerVoltage),
      seriesResistance: Number(values.seriesResistance),
      loadResistance: Number(values.loadResistance),
      minimumZenerCurrent:
        optionalMin === "" ? 0 : Number(optionalMin) / 1000,
      maximumZenerPower:
        optionalPower === "" ? undefined : Number(optionalPower) / 1000,
    };
  }, [values]);

  const result = useMemo(() => {
    if (!parsedInput) return null;
    return calculateZenerRegulator(parsedInput);
  }, [parsedInput]);

  const handleChange = (
    name: keyof typeof initialValues,
    value: string
  ) => {
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) return;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const reset = () => setValues(initialValues);

  const data = result?.success ? result.data : null;

  return (
    <div className="zener-calculator">
      <div className="zener-calculator__intro">
        <div className="zener-calculator__intro-icon">
          <Zap size={22} />
        </div>

        <div>
          <h2>Zener Diode Regulator Calculator</h2>
          <p>
            Analyze a Zener diode voltage regulator and check
            its current and power conditions.
          </p>
        </div>

        <button
          type="button"
          className="zener-calculator__reset"
          onClick={reset}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="zener-calculator__formula">
        <span>VOLTAGE REGULATION</span>
        <strong>Vin → Rs → Vout</strong>
        <p>
          The Zener diode is connected in reverse bias across
          the load.
        </p>
      </div>

      <div className="zener-calculator__section-heading">
        <div>
          <h3>Circuit parameters</h3>
          <p>Enter the supply, diode and load values.</p>
        </div>
      </div>

      <div className="zener-calculator__grid">
        {fields.map((field) => (
          <div className="zener-calculator__field" key={field.name}>
            <label htmlFor={`zener-${field.name}`}>
              <span>{field.symbol}</span>
              {field.label}
              {!field.required && (
                <small>Optional</small>
              )}
            </label>

            <div className="zener-calculator__input-wrap">
              <input
                id={`zener-${field.name}`}
                type="text"
                inputMode="decimal"
                value={values[field.name]}
                onChange={(event) =>
                  handleChange(field.name, event.target.value)
                }
                placeholder="Enter value"
              />
              <span>{field.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="zener-calculator__helper">
        <Activity size={16} />
        <span>
          Minimum Zener current and maximum power are used
          to check the diode's operating limits.
        </span>
      </div>

      {result && (
        <div className="zener-calculator__results">
          {result.success && data ? (
            <>
              <div className="zener-calculator__result-heading">
                <div>
                  <span>ANALYSIS RESULTS</span>
                  <h3>Regulator performance</h3>
                </div>

                <div
                  className={`zener-calculator__status ${
                    data.regulationStatus === "REGULATING"
                      ? "is-safe"
                      : "is-warning"
                  }`}
                >
                  {data.regulationStatus === "REGULATING" ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <AlertTriangle size={15} />
                  )}
                  {data.regulationStatus}
                </div>
              </div>

              <div className="zener-calculator__result-grid">
                <div className="zener-calculator__result-card">
                  <span>Series Current (Is)</span>
                  <strong>{formatNumber(data.seriesCurrent * 1000)}</strong>
                  <small>mA</small>
                </div>

                <div className="zener-calculator__result-card">
                  <span>Load Current (IL)</span>
                  <strong>{formatNumber(data.loadCurrent * 1000)}</strong>
                  <small>mA</small>
                </div>

                <div className="zener-calculator__result-card">
                  <span>Zener Current (Iz)</span>
                  <strong>{formatNumber(data.zenerCurrent * 1000)}</strong>
                  <small>mA</small>
                </div>

                <div className="zener-calculator__result-card">
                  <span>Output Voltage</span>
                  <strong>{formatNumber(data.loadVoltage)}</strong>
                  <small>V</small>
                </div>

                <div className="zener-calculator__result-card">
                  <span>Zener Power</span>
                  <strong>{formatNumber(data.zenerPower * 1000)}</strong>
                  <small>mW</small>
                </div>

                <div className="zener-calculator__result-card">
                  <span>Resistor Power</span>
                  <strong>{formatNumber(data.resistorPower * 1000)}</strong>
                  <small>mW</small>
                </div>
              </div>

              <div className="zener-calculator__checks">
                <h4>
                  <CheckCircle2 size={16} />
                  Component checks
                </h4>

                <div>
                  <span>Zener power rating</span>
                  <strong
                    className={
                      data.zenerPowerStatus === "OVER LIMIT"
                        ? "is-danger"
                        : "is-safe"
                    }
                  >
                    {data.zenerPowerStatus}
                  </strong>
                </div>

                <div>
                  <span>Recommended series resistance</span>
                  <strong>
                    {formatNumber(data.recommendedResistance)} Ω
                  </strong>
                </div>
              </div>

              <div className="zener-calculator__formulas">
                <h4>
                  <Calculator size={16} />
                  Formulas used
                </h4>

                {Object.entries(data.formulas).map(
                  ([label, formula]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <code>{formula}</code>
                    </div>
                  )
                )}
              </div>
            </>
          ) : (
            <div className="zener-calculator__error">
              <AlertTriangle size={17} />
              {result.error}
            </div>
          )}
        </div>
      )}

      <div className="zener-calculator__note">
        <AlertTriangle size={17} />
        <p>
          <strong>Design note:</strong> This is an idealized
          regulator calculation. Check the diode datasheet,
          resistor rating, supply tolerance and thermal limits
          before using a real circuit.
        </p>
      </div>
    </div>
  );
}
