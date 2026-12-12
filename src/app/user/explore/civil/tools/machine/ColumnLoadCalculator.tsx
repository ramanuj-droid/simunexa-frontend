
"use client";

import { useState } from "react";
import {
  Calculator,
  Activity,
  Info,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

import ToolWorkspace from "../components/ToolWorkspace";
import {
  calculateColumnLoad,
  type ColumnLoadResult,
} from "../engines/column-load-calculator";

import "./ColumnLoadCalculator.scss";

const INITIAL_INPUTS = {
  axialLoad: "500",
  width: "300",
  depth: "300",
  allowableStress: "10",
};

export default function ColumnLoadCalculator() {
  const [inputs, setInputs] = useState(INITIAL_INPUTS);
  const [result, setResult] = useState<ColumnLoadResult | null>(null);
  const [error, setError] = useState("");

  const handleChange = (
    name: keyof typeof INITIAL_INPUTS,
    value: string
  ) => {
    setInputs((previous) => ({
      ...previous,
      [name]: value,
    }));

    setResult(null);
    setError("");
  };

  const handleCalculate = () => {
    const response = calculateColumnLoad({
      axialLoad: Number(inputs.axialLoad),
      width: Number(inputs.width),
      depth: Number(inputs.depth),
      allowableStress: Number(inputs.allowableStress),
    });

    if (!response.success || !response.result) {
      setResult(null);
      setError(response.error || "Unable to calculate column capacity.");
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
      title="Column Load Calculator"
      description="Calculate axial compressive stress, allowable load capacity, and load utilization for a rectangular column."
      category="Structural Engineering"
      type="calculator"
      onReset={handleReset}
    >
      <div className="column-calculator">
        <div className="column-calculator__intro">
          <div className="column-calculator__intro-icon">
            <Calculator size={22} />
          </div>

          <div>
            <h2>Column Parameters</h2>
            <p>
              Enter the applied axial load, column dimensions, and
              allowable compressive stress.
            </p>
          </div>
        </div>

        <div className="column-calculator__layout">
          {/* INPUT PANEL */}

          <section className="column-calculator__panel">
            <div className="column-calculator__section-heading">
              <h3>Input Parameters</h3>
              <span>SI Units</span>
            </div>

            <div className="column-calculator__field">
              <label htmlFor="column-load">
                Applied Axial Load (P)
              </label>

              <div className="column-calculator__input-wrap">
                <input
                  id="column-load"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.axialLoad}
                  onChange={(event) =>
                    handleChange("axialLoad", event.target.value)
                  }
                  placeholder="Enter axial load"
                />
                <span>kN</span>
              </div>
            </div>

            <div className="column-calculator__divider">
              Column Dimensions
            </div>

            <div className="column-calculator__field">
              <label htmlFor="column-width">
                Width (b)
              </label>

              <div className="column-calculator__input-wrap">
                <input
                  id="column-width"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.width}
                  onChange={(event) =>
                    handleChange("width", event.target.value)
                  }
                  placeholder="Enter width"
                />
                <span>mm</span>
              </div>
            </div>

            <div className="column-calculator__field">
              <label htmlFor="column-depth">
                Depth (D)
              </label>

              <div className="column-calculator__input-wrap">
                <input
                  id="column-depth"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.depth}
                  onChange={(event) =>
                    handleChange("depth", event.target.value)
                  }
                  placeholder="Enter depth"
                />
                <span>mm</span>
              </div>
            </div>

            <div className="column-calculator__divider">
              Material Parameter
            </div>

            <div className="column-calculator__field">
              <label htmlFor="column-allowable-stress">
                Allowable Compressive Stress
              </label>

              <div className="column-calculator__input-wrap">
                <input
                  id="column-allowable-stress"
                  type="number"
                  min="0"
                  step="any"
                  value={inputs.allowableStress}
                  onChange={(event) =>
                    handleChange(
                      "allowableStress",
                      event.target.value
                    )
                  }
                  placeholder="Enter allowable stress"
                />
                <span>MPa</span>
              </div>
            </div>

            <p className="column-calculator__hint">
              Enter the allowable stress from the applicable material
              specification or design basis.
            </p>

            {error && (
              <div className="column-calculator__error" role="alert">
                {error}
              </div>
            )}

            <button
              type="button"
              className="column-calculator__calculate"
              onClick={handleCalculate}
            >
              <Calculator size={17} />
              Calculate Column Capacity
            </button>
          </section>

          {/* RESULTS PANEL */}

          <section className="column-calculator__panel column-calculator__results">
            <div className="column-calculator__section-heading">
              <h3>Calculation Results</h3>
              <Activity size={19} />
            </div>

            {!result ? (
              <div className="column-calculator__empty">
                <div className="column-calculator__empty-icon">
                  <Calculator size={30} />
                </div>

                <h3>Results will appear here</h3>
                <p>
                  Enter your column parameters and calculate to view
                  stress, load capacity, and utilization.
                </p>
              </div>
            ) : (
              <>
                <div
                  className={`column-calculator__status column-calculator__status--${result.status.toLowerCase()}`}
                >
                  {result.status === "SAFE" ? (
                    <ShieldCheck size={22} />
                  ) : (
                    <AlertTriangle size={22} />
                  )}

                  <div>
                    <strong>
                      {result.status === "SAFE"
                        ? "Within Allowable Stress"
                        : "Allowable Stress Exceeded"}
                    </strong>

                    <span>
                      {result.status === "SAFE"
                        ? "Applied stress is within the entered allowable limit."
                        : "Applied stress exceeds the entered allowable limit."}
                    </span>
                  </div>
                </div>

                <div className="column-calculator__result-grid">
                  <div className="column-calculator__result-card">
                    <span>Cross-sectional Area</span>
                    <strong>
                      {formatValue(result.crossSectionalArea)}
                    </strong>
                    <small>mm²</small>
                  </div>

                  <div className="column-calculator__result-card">
                    <span>Applied Compressive Stress</span>
                    <strong>
                      {formatValue(result.appliedStress)}
                    </strong>
                    <small>MPa</small>
                  </div>

                  <div className="column-calculator__result-card column-calculator__result-card--highlight">
                    <span>Allowable Load Capacity</span>
                    <strong>
                      {formatValue(result.loadCapacity)}
                    </strong>
                    <small>kN</small>
                  </div>

                  <div className="column-calculator__result-card">
                    <span>Allowable Stress</span>
                    <strong>
                      {formatValue(result.allowableStress)}
                    </strong>
                    <small>MPa</small>
                  </div>

                  <div className="column-calculator__result-card">
                    <span>Load Utilization</span>
                    <strong>
                      {formatValue(result.utilization)}
                    </strong>
                    <small>%</small>
                  </div>

                  <div className="column-calculator__result-card">
                    <span>Remaining Load Capacity</span>
                    <strong>
                      {formatValue(result.remainingCapacity)}
                    </strong>
                    <small>kN</small>
                  </div>
                </div>

                <div className="column-calculator__utilization">
                  <div className="column-calculator__utilization-heading">
                    <span>Capacity Utilization</span>
                    <strong>
                      {formatValue(result.utilization)}%
                    </strong>
                  </div>

                  <div className="column-calculator__progress">
                    <div
                      className={
                        result.status === "SAFE"
                          ? "column-calculator__progress-fill"
                          : "column-calculator__progress-fill column-calculator__progress-fill--exceeded"
                      }
                      style={{
                        width: `${Math.min(result.utilization, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </>
            )}
          </section>
        </div>

        {/* FORMULA REFERENCE */}

        <section className="column-calculator__formula">
          <div className="column-calculator__formula-heading">
            <Info size={18} />
            <h3>Formula Reference</h3>
          </div>

          <div className="column-calculator__formula-grid">
            <div>
              <span>Cross-sectional Area</span>
              <strong>A = b × D</strong>
            </div>

            <div>
              <span>Applied Compressive Stress</span>
              <strong>σ = P / A</strong>
            </div>

            <div>
              <span>Allowable Load Capacity</span>
              <strong>Pallow = σallow × A</strong>
            </div>

            <div>
              <span>Load Utilization</span>
              <strong>Utilization = (P / Pallow) × 100</strong>
            </div>
          </div>

          <p>
            Unit conversion: P is converted from kN to N. Since
            1 MPa = 1 N/mm², the calculated stress is expressed in MPa.
          </p>
        </section>

        <div className="column-calculator__disclaimer">
          <Info size={16} />
          <p>
            This is a simplified concentric axial-load calculation.
            It does not account for buckling, slenderness, eccentricity,
            bending, reinforcement, or material-specific design codes.
          </p>
        </div>
      </div>
    </ToolWorkspace>
  );
}
