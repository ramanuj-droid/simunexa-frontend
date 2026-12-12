
"use client";

import { useState } from "react";
import { Calculator, RotateCcw, Activity, Info } from "lucide-react";

import ToolWorkspace from "../components/ToolWorkspace";
import {
  calculateBeamLoads,
  type BeamLoadResult,
} from "../engines/beam-load-calculator";

import "./BeamLoadCalculator.scss";

const INITIAL_INPUTS = {
  span: "6",
  pointLoad: "10",
  pointLoadPosition: "3",
  udl: "2",
};

export default function BeamLoadCalculator() {
  const [inputs, setInputs] = useState(INITIAL_INPUTS);
  const [result, setResult] = useState<BeamLoadResult | null>(null);
  const [error, setError] = useState("");

  const handleChange = (name: keyof typeof INITIAL_INPUTS, value: string) => {
    setInputs((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
    setError("");
  };

  const handleCalculate = () => {
    const response = calculateBeamLoads({
      span: Number(inputs.span),
      pointLoad: Number(inputs.pointLoad),
      pointLoadPosition: Number(inputs.pointLoadPosition),
      udl: Number(inputs.udl),
    });

    if (!response.success || !response.result) {
      setResult(null);
      setError(response.error || "Unable to calculate beam loads.");
      return;
    }

    setError("");
    setResult(response.result);
  };

  const handleReset = () => {
    setInputs(INITIAL_INPUTS);
    setResult(null);
    setError("");
  };

  const formatValue = (value: number) =>
    value.toLocaleString("en-IN", {
      maximumFractionDigits: 4,
    });

  return (
    <ToolWorkspace
      title="Beam Load Calculator"
      description="Calculate support reactions, shear force, and bending moment for a simply supported beam."
      category="Structural Engineering"
      type="calculator"
      onReset={handleReset}
    >
      <div className="beam-calculator">
        <div className="beam-calculator__intro">
          <div className="beam-calculator__intro-icon">
            <Calculator size={22} />
          </div>

          <div>
            <h2>Beam Parameters</h2>
            <p>
              Enter the beam dimensions and applied loads to calculate
              structural reactions.
            </p>
          </div>
        </div>

        <div className="beam-calculator__layout">
          {/* Input Panel */}

          <section className="beam-calculator__panel">
            <div className="beam-calculator__section-heading">
              <h3>Input Parameters</h3>
              <span>SI Units</span>
            </div>

            <div className="beam-calculator__field">
              <label htmlFor="beam-span">Beam Span (L)</label>

              <div className="beam-calculator__input-wrap">
                <input
                  id="beam-span"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.span}
                  onChange={(event) =>
                    handleChange("span", event.target.value)
                  }
                  placeholder="Enter beam span"
                />
                <span>m</span>
              </div>
            </div>

            <div className="beam-calculator__divider">
              Point Load
            </div>

            <div className="beam-calculator__field">
              <label htmlFor="beam-point-load">
                Concentrated Load (P)
              </label>

              <div className="beam-calculator__input-wrap">
                <input
                  id="beam-point-load"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.pointLoad}
                  onChange={(event) =>
                    handleChange("pointLoad", event.target.value)
                  }
                  placeholder="Enter point load"
                />
                <span>kN</span>
              </div>
            </div>

            <div className="beam-calculator__field">
              <label htmlFor="beam-point-position">
                Distance from Left Support (a)
              </label>

              <div className="beam-calculator__input-wrap">
                <input
                  id="beam-point-position"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.pointLoadPosition}
                  onChange={(event) =>
                    handleChange(
                      "pointLoadPosition",
                      event.target.value
                    )
                  }
                  placeholder="Enter distance"
                />
                <span>m</span>
              </div>
            </div>

            <div className="beam-calculator__divider">
              Distributed Load
            </div>

            <div className="beam-calculator__field">
              <label htmlFor="beam-udl">
                Uniformly Distributed Load (w)
              </label>

              <div className="beam-calculator__input-wrap">
                <input
                  id="beam-udl"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.udl}
                  onChange={(event) =>
                    handleChange("udl", event.target.value)
                  }
                  placeholder="Enter UDL"
                />
                <span>kN/m</span>
              </div>
            </div>

            <p className="beam-calculator__hint">
              Enter 0 for a load type that is not acting on the beam.
            </p>

            {error && (
              <div className="beam-calculator__error" role="alert">
                {error}
              </div>
            )}

            <button
              type="button"
              className="beam-calculator__calculate"
              onClick={handleCalculate}
            >
              <Calculator size={17} />
              Calculate Beam Loads
            </button>
          </section>

          {/* Results Panel */}

          <section className="beam-calculator__panel beam-calculator__results">
            <div className="beam-calculator__section-heading">
              <h3>Calculation Results</h3>
              <Activity size={19} />
            </div>

            {!result ? (
              <div className="beam-calculator__empty">
                <div className="beam-calculator__empty-icon">
                  <Calculator size={30} />
                </div>

                <h3>Results will appear here</h3>
                <p>
                  Enter your beam parameters and click Calculate Beam
                  Loads to view the results.
                </p>
              </div>
            ) : (
              <>
                <div className="beam-calculator__result-grid">
                  <div className="beam-calculator__result-card">
                    <span>Left Reaction (RA)</span>
                    <strong>
                      {formatValue(result.leftReaction)}
                    </strong>
                    <small>kN</small>
                  </div>

                  <div className="beam-calculator__result-card">
                    <span>Right Reaction (RB)</span>
                    <strong>
                      {formatValue(result.rightReaction)}
                    </strong>
                    <small>kN</small>
                  </div>

                  <div className="beam-calculator__result-card">
                    <span>Total Applied Load</span>
                    <strong>
                      {formatValue(result.totalLoad)}
                    </strong>
                    <small>kN</small>
                  </div>

                  <div className="beam-calculator__result-card">
                    <span>Maximum Shear Force</span>
                    <strong>
                      {formatValue(result.maximumShear)}
                    </strong>
                    <small>kN</small>
                  </div>

                  <div className="beam-calculator__result-card beam-calculator__result-card--highlight">
                    <span>Maximum Bending Moment</span>
                    <strong>
                      {formatValue(result.maximumMoment)}
                    </strong>
                    <small>kN·m</small>
                  </div>

                  <div className="beam-calculator__result-card">
                    <span>Moment at Point Load</span>
                    <strong>
                      {formatValue(result.pointLoadMoment)}
                    </strong>
                    <small>kN·m</small>
                  </div>
                </div>

                <div className="beam-calculator__positions">
                  <div>
                    <span>Maximum Shear Position</span>
                    <strong>
                      {formatValue(result.maximumShearPosition)} m
                    </strong>
                  </div>

                  <div>
                    <span>Maximum Moment Position</span>
                    <strong>
                      {formatValue(result.maximumMomentPosition)} m
                    </strong>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>

        {/* Formula Reference */}

        <section className="beam-calculator__formula">
          <div className="beam-calculator__formula-heading">
            <Info size={18} />
            <h3>Formula Reference</h3>
          </div>

          <div className="beam-calculator__formula-grid">
            <div>
              <span>Left Support Reaction</span>
              <strong>
                RA = [P(L − a) + wL²/2] / L
              </strong>
            </div>

            <div>
              <span>Right Support Reaction</span>
              <strong>
                RB = [Pa + wL²/2] / L
              </strong>
            </div>

            <div>
              <span>Shear Force</span>
              <strong>
                V(x) = RA − wx − P (after point load)
              </strong>
            </div>

            <div>
              <span>Bending Moment</span>
              <strong>
                M(x) = RAx − wx²/2 − P(x − a)
              </strong>
            </div>
          </div>

          <p>
            Assumption: Simply supported beam, vertical downward loads,
            constant full-span UDL, and ideal pin and roller supports.
          </p>
        </section>

        <div className="beam-calculator__disclaimer">
          <Info size={16} />
          <p>
            This tool is intended for educational calculations. It does
            not replace a complete structural design or applicable
            engineering code checks.
          </p>
        </div>
      </div>
    </ToolWorkspace>
  );
}
