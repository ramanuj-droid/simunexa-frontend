
"use client";

import { useMemo, useState } from "react";
import { Activity, RotateCcw, Cpu, CheckCircle2, AlertTriangle, Calculator,} from "lucide-react";

import { calculateBJTOperatingPoint, type BJTInput, type BJTType,} from "../engines/bjt-operating-point";

import "./BJTOperatingPointCalculator.scss";

const initialValues = {
  baseCurrent: "50",
  currentGain: "100",
  collectorEmitterVoltage: "5",
  saturationVoltage: "0.2",
  maximumCollectorCurrent: "500",
  maximumPowerDissipation: "625",
};

const formatNumber = (value: number, digits = 4) =>
  Number(value.toPrecision(digits)).toLocaleString("en-US", {
    maximumFractionDigits: digits,
  });

export default function BJTOperatingPointCalculator() {
  const [transistorType, setTransistorType] =
    useState<BJTType>("NPN");

  const [values, setValues] = useState(initialValues);

  const parsedInput = useMemo<BJTInput>(() => ({
    transistorType,
    baseCurrent: Number(values.baseCurrent) / 1_000_000,
    currentGain: Number(values.currentGain),
    collectorEmitterVoltage: Number(
      values.collectorEmitterVoltage
    ),
    saturationVoltage: Number(values.saturationVoltage),
    maximumCollectorCurrent:
      values.maximumCollectorCurrent.trim() === ""
        ? undefined
        : Number(values.maximumCollectorCurrent) / 1000,
    maximumPowerDissipation:
      values.maximumPowerDissipation.trim() === ""
        ? undefined
        : Number(values.maximumPowerDissipation) / 1000,
  }), [transistorType, values]);

  const result = useMemo(() => {
    if (
      values.baseCurrent.trim() === "" ||
      values.currentGain.trim() === "" ||
      values.collectorEmitterVoltage.trim() === "" ||
      values.saturationVoltage.trim() === ""
    ) {
      return null;
    }

    return calculateBJTOperatingPoint(parsedInput);
  }, [parsedInput, values]);

  const data = result?.success ? result.data : null;

  const handleChange = (
    key: keyof typeof initialValues,
    value: string
  ) => {
    if (value !== "" && !/^\d*\.?\d*$/.test(value)) return;

    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const reset = () => setValues(initialValues);

  const getStatusClass = (region: string) => {
    if (region === "FORWARD ACTIVE") return "is-active";
    if (region === "CUTOFF") return "is-cutoff";
    return "is-saturation";
  };

  return (
    <div className="bjt-calculator">
      <div className="bjt-calculator__intro">
        <div className="bjt-calculator__intro-icon">
          <Cpu size={22} />
        </div>

        <div>
          <h2>BJT Operating Point Calculator</h2>
          <p>
            Calculate transistor currents, power dissipation
            and DC operating characteristics.
          </p>
        </div>

        <button
          type="button"
          className="bjt-calculator__reset"
          onClick={reset}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="bjt-calculator__device">
        <h3>Select Transistor Type</h3>

        <div className="bjt-calculator__device-options">
          {(["NPN", "PNP"] as const).map((type) => (
            <button
              key={type}
              type="button"
              className={
                transistorType === type ? "is-selected" : ""
              }
              onClick={() => setTransistorType(type)}
            >
              {type} Transistor
            </button>
          ))}
        </div>

        <p>
          Calculations use current and voltage magnitudes.
          PNP results are reported as magnitudes.
        </p>
      </div>

      <div className="bjt-calculator__section-heading">
        <h3>Transistor Parameters</h3>
        <p>Enter the known device characteristics.</p>
      </div>

      <div className="bjt-calculator__inputs">
        <div className="bjt-calculator__field">
          <label htmlFor="bjt-base-current">
            Base Current (IB)
          </label>
          <div className="bjt-calculator__input-wrap">
            <input
              id="bjt-base-current"
              type="text"
              inputMode="decimal"
              value={values.baseCurrent}
              onChange={(e) =>
                handleChange("baseCurrent", e.target.value)
              }
            />
            <span>µA</span>
          </div>
        </div>

        <div className="bjt-calculator__field">
          <label htmlFor="bjt-beta">
            DC Current Gain (β)
          </label>
          <div className="bjt-calculator__input-wrap">
            <input
              id="bjt-beta"
              type="text"
              inputMode="decimal"
              value={values.currentGain}
              onChange={(e) =>
                handleChange("currentGain", e.target.value)
              }
            />
            <span>hFE</span>
          </div>
        </div>

        <div className="bjt-calculator__field">
          <label htmlFor="bjt-vce">
            Collector-Emitter Voltage (VCE)
          </label>
          <div className="bjt-calculator__input-wrap">
            <input
              id="bjt-vce"
              type="text"
              inputMode="decimal"
              value={values.collectorEmitterVoltage}
              onChange={(e) =>
                handleChange(
                  "collectorEmitterVoltage",
                  e.target.value
                )
              }
            />
            <span>V</span>
          </div>
        </div>

        <div className="bjt-calculator__field">
          <label htmlFor="bjt-vcesat">
            Saturation Voltage (VCE sat)
          </label>
          <div className="bjt-calculator__input-wrap">
            <input
              id="bjt-vcesat"
              type="text"
              inputMode="decimal"
              value={values.saturationVoltage}
              onChange={(e) =>
                handleChange(
                  "saturationVoltage",
                  e.target.value
                )
              }
            />
            <span>V</span>
          </div>
        </div>
      </div>

      <div className="bjt-calculator__section-heading bjt-calculator__optional-heading">
        <h3>Device Ratings</h3>
        <p>Optional limits for basic component checks.</p>
      </div>

      <div className="bjt-calculator__inputs">
        <div className="bjt-calculator__field">
          <label htmlFor="bjt-max-current">
            Maximum Collector Current
          </label>
          <div className="bjt-calculator__input-wrap">
            <input
              id="bjt-max-current"
              type="text"
              inputMode="decimal"
              value={values.maximumCollectorCurrent}
              onChange={(e) =>
                handleChange(
                  "maximumCollectorCurrent",
                  e.target.value
                )
              }
            />
            <span>mA</span>
          </div>
        </div>

        <div className="bjt-calculator__field">
          <label htmlFor="bjt-max-power">
            Maximum Power Dissipation
          </label>
          <div className="bjt-calculator__input-wrap">
            <input
              id="bjt-max-power"
              type="text"
              inputMode="decimal"
              value={values.maximumPowerDissipation}
              onChange={(e) =>
                handleChange(
                  "maximumPowerDissipation",
                  e.target.value
                )
              }
            />
            <span>mW</span>
          </div>
        </div>
      </div>

      <div className="bjt-calculator__helper">
        <Activity size={16} />
        <span>
          Base current is entered in µA. Collector current
          and emitter current are calculated automatically.
        </span>
      </div>

      {result && (
        <div className="bjt-calculator__results">
          {result.success && data ? (
            <>
              <div className="bjt-calculator__result-heading">
                <div>
                  <span>DEVICE ANALYSIS</span>
                  <h3>BJT Operating Characteristics</h3>
                </div>

                <span
                  className={`bjt-calculator__status ${getStatusClass(
                    data.operatingRegion
                  )}`}
                >
                  {data.operatingRegion === "FORWARD ACTIVE" ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    <AlertTriangle size={15} />
                  )}
                  {data.operatingRegion}
                </span>
              </div>

              <div className="bjt-calculator__qpoint">
                <div>
                  <span>Q-POINT VOLTAGE</span>
                  <strong>
                    {formatNumber(data.qPoint.voltage)} V
                  </strong>
                </div>

                <div>
                  <span>Q-POINT CURRENT</span>
                  <strong>
                    {formatNumber(data.qPoint.current * 1000)} mA
                  </strong>
                </div>
              </div>

              <div className="bjt-calculator__result-grid">
                <div className="bjt-calculator__result-card">
                  <span>Collector Current (IC)</span>
                  <strong>
                    {formatNumber(data.collectorCurrent * 1000)}
                  </strong>
                  <small>mA</small>
                </div>

                <div className="bjt-calculator__result-card">
                  <span>Emitter Current (IE)</span>
                  <strong>
                    {formatNumber(data.emitterCurrent * 1000)}
                  </strong>
                  <small>mA</small>
                </div>

                <div className="bjt-calculator__result-card">
                  <span>Power Dissipation</span>
                  <strong>
                    {formatNumber(data.powerDissipation * 1000)}
                  </strong>
                  <small>mW</small>
                </div>

                <div className="bjt-calculator__result-card">
                  <span>Current Gain (β)</span>
                  <strong>{formatNumber(data.currentGain)}</strong>
                  <small>hFE</small>
                </div>
              </div>

              <div className="bjt-calculator__checks">
                <h4>
                  <CheckCircle2 size={16} />
                  Device Rating Checks
                </h4>

                <div>
                  <span>Collector current limit</span>
                  <strong
                    className={
                      data.collectorCurrentStatus === "OVER LIMIT"
                        ? "is-danger"
                        : "is-safe"
                    }
                  >
                    {data.collectorCurrentStatus}
                  </strong>
                </div>

                <div>
                  <span>Power dissipation limit</span>
                  <strong
                    className={
                      data.powerStatus === "OVER LIMIT"
                        ? "is-danger"
                        : "is-safe"
                    }
                  >
                    {data.powerStatus}
                  </strong>
                </div>
              </div>

              <div className="bjt-calculator__formulas">
                <h4>
                  <Calculator size={16} />
                  Formulas Used
                </h4>

                {Object.entries(data.formulas).map(
                  ([key, formula]) => (
                    <div key={key}>
                      <span>{key}</span>
                      <code>{formula}</code>
                    </div>
                  )
                )}
              </div>
            </>
          ) : (
            <div className="bjt-calculator__error">
              <AlertTriangle size={17} />
              {result.error}
            </div>
          )}
        </div>
      )}

      <div className="bjt-calculator__note">
        <AlertTriangle size={17} />
        <p>
          <strong>Engineering note:</strong> This is an
          idealized device-level model. Actual BJT operation
          depends on temperature, device characteristics,
          load line and datasheet limits.
        </p>
      </div>
    </div>
  );
}
