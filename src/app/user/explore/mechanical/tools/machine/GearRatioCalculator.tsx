"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Calculator, Settings, Gauge, Activity, RefreshCw, Cog,} from "lucide-react";
import { calculateGearRatio, formatGearValue, GEAR_RATIO_FORMULAS, type GearConfiguration,} from "../engines/gear-ratio";

import "./GearRatioCalculator.scss";

export default function GearRatioCalculator() {
  const [driverTeeth, setDriverTeeth] = useState("20");
  const [drivenTeeth, setDrivenTeeth] = useState("60");
  const [inputRPM, setInputRPM] = useState("1500");
  const [inputTorque, setInputTorque] = useState("50");

  const [configuration, setConfiguration] =
    useState<GearConfiguration>("external");

  const calculation = useMemo(() => {
    return calculateGearRatio({
      driverTeeth: Number(driverTeeth),
      drivenTeeth: Number(drivenTeeth),
      inputRPM: Number(inputRPM),
      inputTorque: Number(inputTorque),
      configuration,
    });
  }, [
    driverTeeth,
    drivenTeeth,
    inputRPM,
    inputTorque,
    configuration,
  ]);

  const result = calculation.success ? calculation.data : null;

  const resetCalculator = () => {
    setDriverTeeth("20");
    setDrivenTeeth("60");
    setInputRPM("1500");
    setInputTorque("50");
    setConfiguration("external");
  };

  return (
    <div className="gear-ratio-calculator">
      <div className="gear-ratio-calculator__intro">
        <div>
          <span className="gear-ratio-calculator__eyebrow">
            ENGINEERING MECHANICS
          </span>
          <h2>Gear Ratio Analysis</h2>
          <p>
            Calculate gear ratio, output speed and ideal torque
            for a pair of meshing gears.
          </p>
        </div>

        <button
          type="button"
          className="gear-ratio-calculator__reset"
          onClick={resetCalculator}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="gear-ratio-calculator__layout">
        {/* INPUT PANEL */}

        <section className="gear-ratio-calculator__panel">
          <div className="gear-ratio-calculator__panel-heading">
            <div className="gear-ratio-calculator__panel-icon">
              <Calculator size={19} />
            </div>

            <div>
              <h3>Gear Parameters</h3>
              <p>Enter the gear and input shaft details.</p>
            </div>
          </div>

          <div className="gear-ratio-calculator__fields">
            <div className="gear-ratio-calculator__field">
              <label htmlFor="gear-configuration">
                Gear Configuration
              </label>

              <select
                id="gear-configuration"
                value={configuration}
                onChange={(e) =>setConfiguration(e.target.value as GearConfiguration)
                }
              >
                <option value="external">
                  External Gear Pair
                </option>
                <option value="internal">
                  Internal Gear Pair
                </option>
              </select>

              <span className="gear-ratio-calculator__hint">
                Select how the two gears mesh.
              </span>
            </div>

            <div className="gear-ratio-calculator__field">
              <label htmlFor="driver-teeth">
                Driver Gear Teeth (T₁)
              </label>

              <input
                id="driver-teeth" type="number"
                min="1" step="1" value={driverTeeth}
                onChange={(e) =>
                  setDriverTeeth(e.target.value)
                }
                placeholder="Enter driver teeth"
              />
            </div>

            <div className="gear-ratio-calculator__field">
              <label htmlFor="driven-teeth">
                Driven Gear Teeth (T₂)
              </label>

              <input
                id="driven-teeth" type="number" min="1" step="1"
                value={drivenTeeth}
                onChange={(e) =>
                  setDrivenTeeth(e.target.value)
                }
                placeholder="Enter driven teeth"
              />
            </div>

            <div className="gear-ratio-calculator__field">
              <label htmlFor="input-rpm">
                Input Speed (N₁)
              </label>

              <div className="gear-ratio-calculator__input-group">
                <input
                  id="input-rpm" type="number"
                  min="0" step="any"
                  value={inputRPM}
                  onChange={(e) =>
                    setInputRPM(e.target.value)
                  }
                  placeholder="Enter input RPM"
                />

                <span>RPM</span>
              </div>
            </div>

            <div className="gear-ratio-calculator__field">
              <label htmlFor="input-torque">
                Input Torque (τ₁)
              </label>

              <div className="gear-ratio-calculator__input-group">
                <input
                  id="input-torque"
                  type="number"
                  min="0"
                  step="any"
                  value={inputTorque}
                  onChange={(e) => setInputTorque(e.target.value)}
                  placeholder="Enter input torque"
                />

                <span>N·m</span>
              </div>
            </div>
          </div>

          {calculation.success ? (
            <div className="gear-ratio-calculator__input-status">
              <Activity size={15} />
              Results update automatically when parameters change.
            </div>
          ) : (
            <div className="gear-ratio-calculator__error">
              {calculation.error.message}
            </div>
          )}
        </section>

        {/* RESULTS PANEL */}

        <section className="gear-ratio-calculator__results">
          <div className="gear-ratio-calculator__panel-heading">
            <div className="gear-ratio-calculator__panel-icon">
              <Gauge size={19} />
            </div>

            <div>
              <h3>Calculation Results</h3>
              <p>Output characteristics of the gear pair.</p>
            </div>
          </div>

          {result ? (
            <>
              <div className="gear-ratio-calculator__ratio-card">
                <span>Overall Gear Ratio</span>

                <strong>
                  {formatGearValue(result.gearRatio, 4)} : 1
                </strong>

                <small>
                  Driven teeth / Driver teeth
                </small>
              </div>

              <div className="gear-ratio-calculator__result-grid">
                <div className="gear-ratio-calculator__result-card gear-ratio-calculator__result-card--highlight">
                  <span>Output Speed</span>
                  <strong>
                    {formatGearValue(result.outputRPM, 2)}
                  </strong>
                  <small>RPM</small>
                </div>

                <div className="gear-ratio-calculator__result-card">
                  <span>Ideal Output Torque</span>
                  <strong>
                    {formatGearValue(result.outputTorque, 2)}
                  </strong>
                  <small>N·m</small>
                </div>

                <div className="gear-ratio-calculator__result-card">
                  <span>Torque Multiplier</span>
                  <strong>
                    {formatGearValue(result.torqueMultiplier, 3)}
                  </strong>
                  <small>×</small>
                </div>

                <div className="gear-ratio-calculator__result-card">
                  <span>Speed Behaviour</span>
                  <strong className="gear-ratio-calculator__behaviour">
                    {result.speedChange}
                  </strong>
                  <small>Based on gear ratio</small>
                </div>
              </div>

              <div className="gear-ratio-calculator__rotation">
                <div className="gear-ratio-calculator__rotation-icon">
                  <RefreshCw size={19} />
                </div>

                <div>
                  <span>Rotation Direction</span>
                  <strong>{result.rotationDirection}</strong>
                </div>

                <div className="gear-ratio-calculator__rotation-value">
                  {configuration === "external" ? "↺  ↻" : "↻  ↻"}
                </div>
              </div>

              <div className="gear-ratio-calculator__gear-summary">
                <div>
                  <span>Driver Gear</span>
                  <strong>{result.driverTeeth} teeth</strong>
                </div>

                <div className="gear-ratio-calculator__gear-divider">
                  <Cog size={19} />
                </div>

                <div>
                  <span>Driven Gear</span>
                  <strong>{result.drivenTeeth} teeth</strong>
                </div>
              </div>
            </>
          ) : (
            <div className="gear-ratio-calculator__result-error">
              <Settings size={25} />
              <p>{calculation.error.message}</p>
              <span>
                Correct the input values to calculate results.
              </span>
            </div>
          )}
        </section>
      </div>

      {/* FORMULAS */}

      <section className="gear-ratio-calculator__formulas">
        <div className="gear-ratio-calculator__formula-heading">
          <div>
            <h3>Formulas Used</h3>
            <p>Fundamental gear transmission equations</p>
          </div>

          <span>Gear Mechanics</span>
        </div>

        <div className="gear-ratio-calculator__formula-grid">
          <div>
            <span>Gear Ratio</span>
            <strong>{GEAR_RATIO_FORMULAS.ratio}</strong>
            <small>Driven gear teeth divided by driver gear teeth</small>
          </div>

          <div>
            <span>Output Speed</span>
            <strong>{GEAR_RATIO_FORMULAS.outputRPM}</strong>
            <small>Input speed divided by gear ratio</small>
          </div>

          <div>
            <span>Ideal Output Torque</span>
            <strong>{GEAR_RATIO_FORMULAS.outputTorque}</strong>
            <small>Input torque multiplied by gear ratio</small>
          </div>
        </div>
      </section>

      <div className="gear-ratio-calculator__note">
        <strong>Engineering note:</strong> Output torque assumes
        100% transmission efficiency and neglects friction and
        mechanical losses. Actual output torque will be lower.
        The calculator assumes a simple pair of meshing gears,
        without an intermediate idler gear.
      </div>
    </div>
  );
}