"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Thermometer, Wind, Activity, Calculator, Info, Flame,} from "lucide-react";

import { calculateSensibleHeat, calculateIdealGas, calculateFirstLaw,
  formatThermoValue, COMMON_GAS_CONSTANTS, THERMODYNAMICS_FORMULAS, type GasVariable,
} from "../engines/thermodynamics";

import "./ThermodynamicsCalculator.scss";

type CalculatorTab = "heat" | "gas" | "first-law";

const ThermodynamicsCalculator = () => {
  const [activeTab, setActiveTab] = useState<CalculatorTab>("heat");

  // Sensible heat inputs
  const [heatMass, setHeatMass] = useState("2");
  const [specificHeat, setSpecificHeat] = useState("4.18");
  const [initialTemperature, setInitialTemperature] = useState("25");
  const [finalTemperature, setFinalTemperature] = useState("80");

  // Ideal gas inputs
  const [solveFor, setSolveFor] = useState<GasVariable>("pressure");
  const [pressure, setPressure] = useState("101.325");
  const [volume, setVolume] = useState("1");
  const [gasMass, setGasMass] = useState("1");
  const [gasTemperature, setGasTemperature] = useState("27");
  const [gasConstant, setGasConstant] = useState("0.287");
  const [selectedGas, setSelectedGas] = useState("Air");

  // First law inputs
  const [firstLawMode, setFirstLawMode] = useState<"solve-internal-energy" | "solve-heat" | "solve-work">("solve-internal-energy");

  const [heatEnergy, setHeatEnergy] = useState("500");
  const [workEnergy, setWorkEnergy] = useState("200");
  const [internalEnergy, setInternalEnergy] = useState("300");

  const heatResult = useMemo(
    () =>
      calculateSensibleHeat({
        mass: Number(heatMass),
        specificHeat: Number(specificHeat),
        initialTemperature: Number(initialTemperature),
        finalTemperature: Number(finalTemperature),
      }),
    [heatMass, specificHeat, initialTemperature, finalTemperature]
  );

  const gasResult = useMemo(
    () =>
      calculateIdealGas({
        solveFor,
        pressureKPa: Number(pressure),
        volumeM3: Number(volume),
        massKg: Number(gasMass),
        temperatureC: Number(gasTemperature),
        gasConstant: Number(gasConstant),
      }),
    [
      solveFor,
      pressure,
      volume,
      gasMass,
      gasTemperature,
      gasConstant,
    ]
  );

  const firstLawResult = useMemo(
    () =>
      calculateFirstLaw({
        mode: firstLawMode,
        heatKJ: Number(heatEnergy),
        workKJ: Number(workEnergy),
        internalEnergyChangeKJ: Number(internalEnergy),
      }),
    [firstLawMode, heatEnergy, workEnergy, internalEnergy]
  );

  const resetCalculator = () => {
    setActiveTab("heat");

    setHeatMass("2");
    setSpecificHeat("4.18");
    setInitialTemperature("25");
    setFinalTemperature("80");

    setSolveFor("pressure");
    setPressure("101.325");
    setVolume("1");
    setGasMass("1");
    setGasTemperature("27");
    setGasConstant("0.287");
    setSelectedGas("Air");

    setFirstLawMode("solve-internal-energy");
    setHeatEnergy("500");
    setWorkEnergy("200");
    setInternalEnergy("300");
  };

  const handleGasChange = (name: string) => {
    setSelectedGas(name);

    const gas = COMMON_GAS_CONSTANTS.find(
      (item) => item.name === name
    );

    if (gas) setGasConstant(String(gas.value));
  };

  const tabs = [
    { id: "heat", label: "Sensible Heat", icon: Flame },
    { id: "gas", label: "Ideal Gas Law", icon: Wind },
    { id: "first-law", label: "First Law", icon: Activity },
  ] as const;

  return (
    <div className="thermodynamics-calculator">
      <div className="thermodynamics-calculator__intro">
        <div>
          <span className="thermodynamics-calculator__eyebrow">
            THERMAL ENGINEERING
          </span>
          <h2>Thermodynamics Calculator</h2>
          <p>
            Calculate heat transfer, ideal gas properties and energy
            changes using fundamental thermodynamic equations.
          </p>
        </div>

        <button type="button" className="thermodynamics-calculator__reset"
          onClick={resetCalculator}>
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="thermodynamics-calculator__tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button type="button"
              key={tab.id}
              className={ activeTab === tab.id ? "is-active" : ""}
              onClick={() => setActiveTab(tab.id)}>
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* SENSIBLE HEAT */}

      {activeTab === "heat" && (
        <div className="thermodynamics-calculator__workspace">
          <section className="thermodynamics-calculator__panel">
            <PanelHeading
              icon={<Flame size={19} />}
              title="Sensible Heat Calculator"
              description="Calculate heat gained or lost by a substance."
            />

            <div className="thermodynamics-calculator__fields">
              <NumberField
                label="Mass" value={heatMass}
                onChange={setHeatMass}
                unit="kg"
                min="0"
              />

              <NumberField
                label="Specific Heat Capacity" value={specificHeat}
                onChange={setSpecificHeat}
                unit="kJ/kg·K" min="0" step="any"
              />

              <NumberField
                label="Initial Temperature" value={initialTemperature}
                onChange={setInitialTemperature}
                unit="°C"
                step="any"
              />

              <NumberField
                label="Final Temperature" value={finalTemperature}
                onChange={setFinalTemperature}
                unit="°C"
                step="any"
              />
            </div>

            <FormulaBox formula={THERMODYNAMICS_FORMULAS.sensibleHeat} />
          </section>

          <section className="thermodynamics-calculator__result-panel">
            <PanelHeading
              icon={<Calculator size={19} />}
              title="Heat Transfer Result"
              description="Calculated energy transfer."
            />

            {heatResult.success ? (
              <>
                <ResultCard
                  label="Heat Transfer"
                  value={formatThermoValue(heatResult.data.heatKJ)}
                  unit="kJ"
                />

                <div className="thermodynamics-calculator__result-list">
                  <ResultRow
                    label="Heat in Joules"
                    value={`${formatThermoValue(heatResult.data.heatJ)} J`}
                  />
                  <ResultRow
                    label="Temperature Change"
                    value={`${formatThermoValue(heatResult.data.temperatureChange)} °C`}
                  />
                  <ResultRow
                    label="Heat Direction"
                    value={heatResult.data.direction}
                  />
                </div>

                <StatusMessage
                  positive={heatResult.data.heatKJ >= 0}
                  text={
                    heatResult.data.direction === "absorbed"
                      ? "The substance absorbs heat." : heatResult.data.direction === "released"
                        ? "The substance releases heat." : "There is no net heat transfer."
                  }
                />
              </>
            ) : (
              <ErrorMessage message={heatResult.error} />
            )}
          </section>
        </div>
      )}

      {/* IDEAL GAS LAW */}

      {activeTab === "gas" && (
        <div className="thermodynamics-calculator__workspace">
          <section className="thermodynamics-calculator__panel">
            <PanelHeading
              icon={<Wind size={19} />}
              title="Ideal Gas Calculator"
              description="Solve one unknown using PV = mRT."
            />

            <div className="thermodynamics-calculator__fields">
              <div className="thermodynamics-calculator__field">
                <label htmlFor="gas-solve-for">Calculate Unknown</label>
                <select id="gas-solve-for" value={solveFor}
                  onChange={(e) => setSolveFor(e.target.value as GasVariable)}>
                  <option value="pressure">Pressure (P)</option>
                  <option value="volume">Volume (V)</option>
                  <option value="mass">Mass (m)</option>
                  <option value="temperature">Temperature (T)</option>
                </select>
              </div>

              <div className="thermodynamics-calculator__field">
                <label htmlFor="gas-preset">Gas Preset</label>
                <select id="gas-preset" value={selectedGas}
                  onChange={(e) => handleGasChange(e.target.value)}>
                  {COMMON_GAS_CONSTANTS.map((gas) => (
                    <option key={gas.name} value={gas.name}>
                      {gas.name}
                    </option>
                  ))}
                  <option value="Custom">Custom</option>
                </select>
              </div>

              <NumberField
                label="Specific Gas Constant"
                value={gasConstant}
                onChange={(value) => {
                  setGasConstant(value);
                  setSelectedGas("Custom");
                }}
                unit="kJ/kg·K"
                min="0"
                step="any"
              />

              <NumberField label="Pressure"
                value={pressure} onChange={setPressure}
                unit="kPa" min="0" step="any"
                disabled={solveFor === "pressure"}
              />

              <NumberField label="Volume"
                value={volume} onChange={setVolume}
                unit="m³" min="0" step="any"
                disabled={solveFor === "volume"}
              />

              <NumberField
                label="Mass"
                value={gasMass}
                onChange={setGasMass}
                unit="kg"
                min="0"
                step="any"
                disabled={solveFor === "mass"}
              />

              <NumberField
                label="Temperature"
                value={gasTemperature}
                onChange={setGasTemperature}
                unit="°C"
                step="any"
                disabled={solveFor === "temperature"}
              />
            </div>

            <FormulaBox formula={THERMODYNAMICS_FORMULAS.idealGas} />

            <div className="thermodynamics-calculator__info">
              <Info size={15} />
              Temperature is converted to Kelvin internally. Pressure
              must be absolute pressure, not gauge pressure.
            </div>
          </section>

          <section className="thermodynamics-calculator__result-panel">
            <PanelHeading
              icon={<Calculator size={19} />}
              title="Gas Property Result"
              description="Calculated ideal gas property."
            />

            {gasResult.success ? (
              <>
                <ResultCard
                  label={`Calculated ${solveFor}`}
                  value={formatThermoValue(gasResult.data.value)}
                  unit={gasResult.data.unit}
                />

                <div className="thermodynamics-calculator__result-list">
                  <ResultRow
                    label="Pressure"
                    value={`${formatThermoValue(gasResult.data.pressureKPa)} kPa`}
                  />
                  <ResultRow
                    label="Volume"
                    value={`${formatThermoValue(gasResult.data.volumeM3)} m³`}
                  />
                  <ResultRow
                    label="Mass"
                    value={`${formatThermoValue(gasResult.data.massKg)} kg`}
                  />
                  <ResultRow
                    label="Temperature"
                    value={`${formatThermoValue(gasResult.data.temperatureK)} K`}
                  />
                  <ResultRow
                    label="Gas Constant"
                    value={`${formatThermoValue(gasResult.data.gasConstant)} kJ/kg·K`}
                  />
                </div>
              </>
            ) : (
              <ErrorMessage message={gasResult.error} />
            )}
          </section>
        </div>
      )}

      {/* FIRST LAW */}

      {activeTab === "first-law" && (
        <div className="thermodynamics-calculator__workspace">
          <section className="thermodynamics-calculator__panel">
            <PanelHeading
              icon={<Activity size={19} />}
              title="First Law Calculator"
              description="Apply the energy balance for a closed system."
            />

            <div className="thermodynamics-calculator__fields">
              <div className="thermodynamics-calculator__field">
                <label htmlFor="first-law-mode">Calculate Unknown</label>
                <select
                  id="first-law-mode"
                  value={firstLawMode}
                  onChange={(e) =>
                    setFirstLawMode(
                      e.target.value as typeof firstLawMode
                    )
                  }
                >
                  <option value="solve-internal-energy">
                    Change in Internal Energy (ΔU)
                  </option>
                  <option value="solve-heat">
                    Heat Supplied (Q)
                  </option>
                  <option value="solve-work">
                    Work Done (W)
                  </option>
                </select>
              </div>

              <NumberField
                label="Heat Supplied (Q)"
                value={heatEnergy}
                onChange={setHeatEnergy}
                unit="kJ"
                step="any"
                disabled={firstLawMode === "solve-heat"}
              />

              <NumberField
                label="Work Done by System (W)"
                value={workEnergy}
                onChange={setWorkEnergy}
                unit="kJ"
                step="any"
                disabled={firstLawMode === "solve-work"}
              />

              <NumberField
                label="Change in Internal Energy (ΔU)"
                value={internalEnergy}
                onChange={setInternalEnergy}
                unit="kJ"
                step="any"
                disabled={firstLawMode === "solve-internal-energy"}
              />
            </div>

            <FormulaBox formula={THERMODYNAMICS_FORMULAS.firstLaw} />

            <div className="thermodynamics-calculator__info">
              <Info size={15} />
              Positive heat means heat enters the system. Positive
              work means work is done by the system.
            </div>
          </section>

          <section className="thermodynamics-calculator__result-panel">
            <PanelHeading
              icon={<Calculator size={19} />}
              title="Energy Balance Result"
              description="Closed-system energy calculation."
            />

            {firstLawResult.success ? (
              <>
                <ResultCard
                  label={
                    firstLawMode === "solve-internal-energy"
                      ? "Change in Internal Energy"
                      : firstLawMode === "solve-heat"
                        ? "Heat Supplied"
                        : "Work Done by System"
                  }
                  value={formatThermoValue(
                    firstLawMode === "solve-internal-energy"
                      ? firstLawResult.data.internalEnergyChangeKJ
                      : firstLawMode === "solve-heat"
                        ? firstLawResult.data.heatKJ
                        : firstLawResult.data.workKJ
                  )}
                  unit="kJ"
                />

                <div className="thermodynamics-calculator__result-list">
                  <ResultRow
                    label="Heat (Q)"
                    value={`${formatThermoValue(firstLawResult.data.heatKJ)} kJ`}
                  />
                  <ResultRow
                    label="Work (W)"
                    value={`${formatThermoValue(firstLawResult.data.workKJ)} kJ`}
                  />
                  <ResultRow
                    label="Internal Energy Change (ΔU)"
                    value={`${formatThermoValue(firstLawResult.data.internalEnergyChangeKJ)} kJ`}
                  />
                </div>

                <div className="thermodynamics-calculator__explanation">
                  {firstLawResult.data.explanation}
                </div>
              </>
            ) : (
              <ErrorMessage message={firstLawResult.error} />
            )}
          </section>
        </div>
      )}

      <div className="thermodynamics-calculator__note">
        <strong>Model assumptions:</strong> Sensible heat assumes
        constant specific heat capacity. The ideal gas calculator
        assumes ideal gas behaviour. The first-law calculator uses a
        closed-system energy balance and does not separately model
        kinetic or potential energy changes.
      </div>
    </div>
  );
};

// ================= REUSABLE UI =================

function PanelHeading({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="thermodynamics-calculator__panel-heading">
      <div className="thermodynamics-calculator__panel-icon">
        {icon}
      </div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function NumberField({ label, value, onChange, unit, min, step, disabled = false,}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit: string;
  min?: string;
  step?: string;
  disabled?: boolean;
}) {
  const id = `thermo-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="thermodynamics-calculator__field">
      <label htmlFor={id}>{label}</label>
      <div className="thermodynamics-calculator__input-group">
        <input
          id={id}
          type="number"
          value={value}
          min={min}
          step={step ?? "any"}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />
        <span>{unit}</span>
      </div>
    </div>
  );
}

function ResultCard({ label, value, unit, }: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="thermodynamics-calculator__result-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{unit}</small>
    </div>
  );
}

function ResultRow({ label, value,}: {
  label: string;
  value: string;
}) {
  return (
    <div className="thermodynamics-calculator__result-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function FormulaBox({ formula }: { formula: string }) {
  return (
    <div className="thermodynamics-calculator__formula">
      <span>Governing Equation</span>
      <strong>{formula}</strong>
    </div>
  );
}

function StatusMessage({ positive, text,}: {
  positive: boolean;
  text: string;
}) {
  return (
    <div className={`thermodynamics-calculator__status ${ positive ? "is-positive" : "is-negative" }`}>
      {text}
    </div>
  );
}

function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="thermodynamics-calculator__error">
      {message}
    </div>
  );
}

export default ThermodynamicsCalculator;