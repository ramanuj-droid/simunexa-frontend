
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  RotateCcw,
  Zap,
  Calculator,
  CheckCircle2,
  AlertTriangle,
  Cpu,
} from "lucide-react";

import {
  calculateTransistorBias,
  type BiasType,
  type TransistorBiasInput,
} from "../engines/transistor-biasing";

import "./TransistorBiasingCalculator.scss";

const initialValues = {
  vcc: "12",
  beta: "100",
  vbe: "0.7",
  vceSat: "0.2",
  rc: "1000",
  re: "100",
  rb: "100000",
  r1: "10000",
  r2: "2200",
};

const formatNumber = (value: number, digits = 4) =>
  Number(value.toPrecision(digits)).toLocaleString("en-US", {
    maximumFractionDigits: digits,
  });

const inputFields = {
  fixed: [
    { key: "vcc", label: "Supply Voltage", symbol: "VCC", unit: "V" },
    { key: "beta", label: "DC Current Gain", symbol: "β", unit: "" },
    { key: "vbe", label: "Base-Emitter Voltage", symbol: "VBE", unit: "V" },
    { key: "vceSat", label: "Saturation Voltage", symbol: "VCE(sat)", unit: "V" },
    { key: "rb", label: "Base Resistance", symbol: "RB", unit: "Ω" },
    { key: "rc", label: "Collector Resistance", symbol: "RC", unit: "Ω" },
    { key: "re", label: "Emitter Resistance", symbol: "RE", unit: "Ω" },
  ],
  "collector-feedback": [
    { key: "vcc", label: "Supply Voltage", symbol: "VCC", unit: "V" },
    { key: "beta", label: "DC Current Gain", symbol: "β", unit: "" },
    { key: "vbe", label: "Base-Emitter Voltage", symbol: "VBE", unit: "V" },
    { key: "vceSat", label: "Saturation Voltage", symbol: "VCE(sat)", unit: "V" },
    { key: "rb", label: "Feedback Resistance", symbol: "RB", unit: "Ω" },
    { key: "rc", label: "Collector Resistance", symbol: "RC", unit: "Ω" },
    { key: "re", label: "Emitter Resistance", symbol: "RE", unit: "Ω" },
  ],
  "voltage-divider": [
    { key: "vcc", label: "Supply Voltage", symbol: "VCC", unit: "V" },
    { key: "beta", label: "DC Current Gain", symbol: "β", unit: "" },
    { key: "vbe", label: "Base-Emitter Voltage", symbol: "VBE", unit: "V" },
    { key: "vceSat", label: "Saturation Voltage", symbol: "VCE(sat)", unit: "V" },
    { key: "r1", label: "Upper Divider Resistance", symbol: "R1", unit: "Ω" },
    { key: "r2", label: "Lower Divider Resistance", symbol: "R2", unit: "Ω" },
    { key: "rc", label: "Collector Resistance", symbol: "RC", unit: "Ω" },
    { key: "re", label: "Emitter Resistance", symbol: "RE", unit: "Ω" },
  ],
} as const;

type InputKey = keyof typeof initialValues;

const biasOptions: {
  value: BiasType;
  label: string;
  description: string;
}[] = [
  {
    value: "fixed",
    label: "Fixed Bias",
    description: "Simple base resistor biasing",
  },
  {
    value: "collector-feedback",
    label: "Collector Feedback",
    description: "Feedback from collector to base",
  },
  {
    value: "voltage-divider",
    label: "Voltage Divider",
    description: "R1 and R2 establish base voltage",
  },
];

export default function TransistorBiasingCalculator() {
  const [biasType, setBiasType] = useState<BiasType>("fixed");
  const [values, setValues] = useState(initialValues);

  const parsedInput = useMemo<TransistorBiasInput>(() => {
    const common = {
      vcc: Number(values.vcc),
      beta: Number(values.beta),
      vbe: Number(values.vbe),
      vceSat: Number(values.vceSat),
      rc: Number(values.rc),
      re: Number(values.re),
      biasType,
    };

    if (biasType === "voltage-divider") {
      return {
        ...common,
        r1: Number(values.r1),
        r2: Number(values.r2),
      };
    }

    return {
      ...common,
      rb: Number(values.rb),
    };
  }, [biasType, values]);

  const hasEmptyField = inputFields[biasType].some(
    (field) => values[field.key].trim() === ""
  );

  const result = useMemo(() => {
    if (hasEmptyField) return null;
    return calculateTransistorBias(parsedInput);
  }, [parsedInput, hasEmptyField]);

  const handleChange = (key: InputKey, value: string) => {
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) return;

    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const reset = () => setValues(initialValues);

  const data = result?.success ? result.data : null;

  const getRegionClass = (region?: string) => {
    if (region === "ACTIVE") return "is-active";
    if (region === "CUTOFF") return "is-cutoff";
    return "is-saturation";
  };

  return (
    <div className="transistor-calculator">
      <div className="transistor-calculator__intro">
        <div className="transistor-calculator__intro-icon">
          <Cpu size={22} />
        </div>

        <div>
          <h2>Transistor Biasing Calculator</h2>
          <p>
            Analyze BJT biasing configurations and determine
            the transistor operating point.
          </p>
        </div>

        <button
          type="button"
          className="transistor-calculator__reset"
          onClick={reset}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="transistor-calculator__mode-heading">
        <h3>Select Bias Configuration</h3>
        <p>Choose the circuit configuration to analyze.</p>
      </div>

      <div className="transistor-calculator__modes">
        {biasOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`transistor-calculator__mode ${
              biasType === option.value ? "is-selected" : ""
            }`}
            onClick={() => setBiasType(option.value)}
          >
            <span>{option.label}</span>
            <small>{option.description}</small>
          </button>
        ))}
      </div>

      <div className="transistor-calculator__section-heading">
        <div>
          <h3>Circuit Parameters</h3>
          <p>Enter the transistor and resistor values.</p>
        </div>
        <span>{biasOptions.find((item) => item.value === biasType)?.label}</span>
      </div>

      <div className="transistor-calculator__inputs">
        {inputFields[biasType].map((field) => (
          <div
            className="transistor-calculator__field"
            key={field.key}
          >
            <label htmlFor={`transistor-${field.key}`}>
              <span>{field.symbol}</span>
              {field.label}
            </label>

            <div className="transistor-calculator__input-wrap">
              <input
                id={`transistor-${field.key}`}
                type="text"
                inputMode="decimal"
                value={values[field.key]}
                onChange={(event) =>
                  handleChange(field.key, event.target.value)
                }
                placeholder="Enter value"
              />
              {field.unit && <span>{field.unit}</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="transistor-calculator__helper">
        <Activity size={16} />
        <span>
          Assumes an NPN silicon BJT transistor operating with
          a fixed DC supply and idealized component values.
        </span>
      </div>

      {hasEmptyField && (
        <div className="transistor-calculator__error">
          <AlertTriangle size={17} />
          Complete all required circuit parameters.
        </div>
      )}

      {result && (
        <div className="transistor-calculator__results">
          {result.success && data ? (
            <>
              <div className="transistor-calculator__result-heading">
                <div>
                  <span>TRANSISTOR ANALYSIS</span>
                  <h3>Operating Point Results</h3>
                </div>

                <div className={`transistor-calculator__status ${getRegionClass(data.operatingRegion)}`}>
                  {data.operatingRegion === "ACTIVE" ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <AlertTriangle size={15} />
                  )}
                  {data.operatingRegion}
                </div>
              </div>

              <div className="transistor-calculator__qpoint">
                <div>
                  <span>Q-POINT VOLTAGE (VCE)</span>
                  <strong>{formatNumber(data.qPoint.voltage)} V</strong>
                </div>
                <div>
                  <span>Q-POINT CURRENT (IC)</span>
                  <strong>{formatNumber(data.qPoint.current * 1000)} mA</strong>
                </div>
              </div>

              <div className="transistor-calculator__result-grid">
                <div className="transistor-calculator__result-card">
                  <span>Base Current (IB)</span>
                  <strong>{formatNumber(data.baseCurrent * 1000)}</strong>
                  <small>mA</small>
                </div>

                <div className="transistor-calculator__result-card">
                  <span>Collector Current (IC)</span>
                  <strong>{formatNumber(data.collectorCurrent * 1000)}</strong>
                  <small>mA</small>
                </div>

                <div className="transistor-calculator__result-card">
                  <span>Emitter Current (IE)</span>
                  <strong>{formatNumber(data.emitterCurrent * 1000)}</strong>
                  <small>mA</small>
                </div>

                <div className="transistor-calculator__result-card">
                  <span>Base Voltage (VB)</span>
                  <strong>{formatNumber(data.baseVoltage)}</strong>
                  <small>V</small>
                </div>

                <div className="transistor-calculator__result-card">
                  <span>Collector Voltage (VC)</span>
                  <strong>{formatNumber(data.collectorVoltage)}</strong>
                  <small>V</small>
                </div>

                <div className="transistor-calculator__result-card">
                  <span>Emitter Voltage (VE)</span>
                  <strong>{formatNumber(data.emitterVoltage)}</strong>
                  <small>V</small>
                </div>
              </div>

              {data.operatingRegion === "SATURATION" && (
                <div className="transistor-calculator__warning">
                  <AlertTriangle size={17} />
                  <span>
                    The active-region calculation exceeds the available
                    collector voltage. The reported Q-point uses the
                    approximate saturation model.
                  </span>
                </div>
              )}

              <div className="transistor-calculator__formulas">
                <h4>
                  <Calculator size={16} />
                  Formulas Used
                </h4>

                {Object.entries(data.formulas).map(([key, formula]) => (
                  <div key={key}>
                    <span>{key.replace(/([A-Z])/g, " $1")}</span>
                    <code>{formula}</code>
                  </div>
                ))}
              </div>

              <div className="transistor-calculator__note">
                <Zap size={16} />
                <p>
                  <strong>Design insight:</strong> The Q-point represents
                  the DC collector current and collector-emitter voltage.
                  A transistor operating in the active region is suitable
                  for linear amplification.
                </p>
              </div>
            </>
          ) : (
            <div className="transistor-calculator__error">
              <AlertTriangle size={17} />
              {result.error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
