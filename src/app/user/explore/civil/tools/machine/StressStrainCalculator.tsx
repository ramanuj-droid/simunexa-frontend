
"use client";

import { useState } from "react";
import ToolWorkspace from "../components/ToolWorkspace";
import {
  calculateStressStrain,
  type StressStrainResult,
} from "../engines/stress-strain-calculator";
import "./StressStrainCalculator.scss";

const initialValues = {
  load: "50",
  area: "100",
  originalLength: "200",
  extension: "0.5",
};

const formatNumber = (value: number, decimals = 3) =>
  value.toLocaleString("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  });

function StressStrainDiagram({
  result,
}: {
  result: StressStrainResult | null;
}) {
  const stress = result ? Math.abs(result.stress) : 0;
  const strain = result ? Math.abs(result.strain) : 0;

  const maxStress = Math.max(stress * 1.25, 10);
  const maxStrain = Math.max(strain * 1.25, 0.01);

  const plotLeft = 52;
  const plotRight = 310;
  const plotTop = 24;
  const plotBottom = 195;

  const pointX =
    plotLeft + (strain / maxStrain) * (plotRight - plotLeft);

  const pointY =
    plotBottom - (stress / maxStress) * (plotBottom - plotTop);

  return (
    <div className="ss-diagram">
      <div className="ss-diagram-heading">
        <span>Stress–strain relationship</span>
        <span className="ss-diagram-tag">Linear elastic model</span>
      </div>

      <svg
        viewBox="0 0 340 245"
        className="ss-graph-svg"
        role="img"
        aria-label="Engineering stress strain graph"
      >
        <defs>
          <linearGradient id="ss-area-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Grid */}
        {[0, 1, 2, 3, 4].map((step) => {
          const y = plotTop + (step / 4) * (plotBottom - plotTop);
          const x = plotLeft + (step / 4) * (plotRight - plotLeft);

          return (
            <g key={step}>
              <line
                x1={plotLeft}
                y1={y}
                x2={plotRight}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
              <line
                x1={x}
                y1={plotTop}
                x2={x}
                y2={plotBottom}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
            </g>
          );
        })}

        {/* Axes */}
        <line
          x1={plotLeft}
          y1={plotTop}
          x2={plotLeft}
          y2={plotBottom}
          stroke="#64748b"
          strokeWidth="1.6"
        />
        <line
          x1={plotLeft}
          y1={plotBottom}
          x2={plotRight + 5}
          y2={plotBottom}
          stroke="#64748b"
          strokeWidth="1.6"
        />

        {/* Linear elastic area and line */}
        <path
          d={`M ${plotLeft} ${plotBottom} L ${pointX} ${pointY} L ${pointX} ${plotBottom} Z`}
          fill="url(#ss-area-gradient)"
        />

        <line
          x1={plotLeft}
          y1={plotBottom}
          x2={pointX}
          y2={pointY}
          stroke="#2563eb"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <circle
          cx={pointX}
          cy={pointY}
          r="5"
          fill="#f97316"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <text
          x={Math.min(pointX + 9, 265)}
          y={Math.max(pointY - 10, 15)}
          fontSize="10"
          fontWeight="700"
          fill="#ea580c"
        >
          {result ? "Calculated point" : "Sample point"}
        </text>

        <text
          x="181"
          y="226"
          fontSize="11"
          fill="#475569"
          textAnchor="middle"
        >
          Strain (ε)
        </text>

        <text
          x="14"
          y="110"
          fontSize="11"
          fill="#475569"
          textAnchor="middle"
          transform="rotate(-90 14 110)"
        >
          Stress (MPa)
        </text>

        <text
          x={plotLeft - 5}
          y={plotBottom + 15}
          fontSize="9"
          fill="#94a3b8"
          textAnchor="end"
        >
          0
        </text>

        <text
          x={plotRight}
          y={plotBottom + 15}
          fontSize="9"
          fill="#94a3b8"
          textAnchor="middle"
        >
          {formatNumber(maxStrain, 4)}
        </text>

        <text
          x={plotLeft - 8}
          y={plotTop + 4}
          fontSize="9"
          fill="#94a3b8"
          textAnchor="end"
        >
          {formatNumber(maxStress, 2)}
        </text>
      </svg>

      <div className="ss-graph-legend">
        <span>
          <i className="ss-legend-line" />
          Linear elastic response
        </span>
        <span>
          <i className="ss-legend-point" />
          Calculated point
        </span>
      </div>

      <p className="ss-diagram-note">
        Illustrative linear relationship. This is not an experimentally
        measured material curve.
      </p>
    </div>
  );
}

export default function StressStrainCalculator() {
  const [values, setValues] = useState(initialValues);
  const [result, setResult] = useState<StressStrainResult | null>(null);
  const [error, setError] = useState("");

  const updateValue = (
    field: keyof typeof initialValues,
    value: string
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
    setResult(null);
    setError("");
  };

  const calculate = () => {
    const response = calculateStressStrain({
      load: Number(values.load),
      area: Number(values.area),
      originalLength: Number(values.originalLength),
      extension: Number(values.extension),
    });

    if (!response.success || !response.result) {
      setResult(null);
      setError(response.message || "Calculation failed.");
      return;
    }

    setError("");
    setResult(response.result);
  };

  const reset = () => {
    setValues(initialValues);
    setResult(null);
    setError("");
  };

  return (
    <ToolWorkspace
      type="calculator"
      category="Structural Engineering"
      title="Stress–Strain Calculator"
      description="Calculate engineering stress, strain and Young's modulus from basic material test measurements."
      onReset={reset}
    >
      <div className="stress-strain-calculator">
        <div className="ss-main-grid">
          <section className="ss-panel ss-input-panel">
            <div className="ss-panel-heading">
              <div>
                <span className="ss-eyebrow">MATERIAL TEST INPUTS</span>
                <h2>Test parameters</h2>
                <p>Enter load and specimen measurements.</p>
              </div>
              <span className="ss-panel-icon">σ</span>
            </div>

            <div className="ss-field-group">
              <label htmlFor="ss-load">Applied load (kN)</label>
              <input
                id="ss-load"
                type="number"
                step="any"
                value={values.load}
                onChange={(event) =>
                  updateValue("load", event.target.value)
                }
                placeholder="Enter applied load"
              />
              <small>Positive = tension; negative = compression.</small>
            </div>

            <div className="ss-field-group">
              <label htmlFor="ss-area">Original cross-sectional area (mm²)</label>
              <input
                id="ss-area"
                type="number"
                min="0"
                step="any"
                value={values.area}
                onChange={(event) =>
                  updateValue("area", event.target.value)
                }
                placeholder="Enter area"
              />
            </div>

            <div className="ss-field-group">
              <label htmlFor="ss-length">Original length (mm)</label>
              <input
                id="ss-length"
                type="number"
                min="0"
                step="any"
                value={values.originalLength}
                onChange={(event) =>
                  updateValue("originalLength", event.target.value)
                }
                placeholder="Enter original length"
              />
            </div>

            <div className="ss-field-group">
              <label htmlFor="ss-extension">Change in length (mm)</label>
              <input
                id="ss-extension"
                type="number"
                step="any"
                value={values.extension}
                onChange={(event) =>
                  updateValue("extension", event.target.value)
                }
                placeholder="Enter extension"
              />
              <small>Positive = elongation; negative = shortening.</small>
            </div>

            {error && (
              <div className="ss-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="button"
              className="ss-calculate-btn"
              onClick={calculate}
            >
              Calculate Stress & Strain
              <span>→</span>
            </button>
          </section>

          <section className="ss-panel ss-visual-panel">
            <StressStrainDiagram result={result} />

            <div className="ss-concept-cards">
              <div>
                <span>σ</span>
                <strong>Stress</strong>
                <small>Internal force per unit area</small>
              </div>
              <div>
                <span>ε</span>
                <strong>Strain</strong>
                <small>Change in length per unit length</small>
              </div>
              <div>
                <span>E</span>
                <strong>Young's modulus</strong>
                <small>Stress divided by strain</small>
              </div>
            </div>
          </section>
        </div>

        {result && (
          <section className="ss-results">
            <div className="ss-results-heading">
              <div>
                <span className="ss-eyebrow">CALCULATION OUTPUT</span>
                <h2>Stress–strain results</h2>
                <p>Calculated using engineering definitions.</p>
              </div>
              <span
                className={`ss-loading-label ${
                  result.loadingType === "COMPRESSION"
                    ? "compression"
                    : ""
                }`}
              >
                {result.loadingType}
              </span>
            </div>

            <div className="ss-result-grid">
              <article className="ss-result-card ss-result-primary">
                <span>Engineering stress (σ)</span>
                <strong>{formatNumber(result.stress)}</strong>
                <small>MPa</small>
              </article>

              <article className="ss-result-card ss-result-primary">
                <span>Engineering strain (ε)</span>
                <strong>{formatNumber(result.strain, 6)}</strong>
                <small>Dimensionless</small>
              </article>

              <article className="ss-result-card ss-result-primary">
                <span>Young's modulus (E)</span>
                <strong>{formatNumber(result.youngsModulus)}</strong>
                <small>MPa</small>
              </article>

              <article className="ss-result-card">
                <span>Strain percentage</span>
                <strong>{formatNumber(result.strainPercentage, 4)}</strong>
                <small>%</small>
              </article>

              <article className="ss-result-card">
                <span>Applied load</span>
                <strong>{formatNumber(result.load)}</strong>
                <small>kN</small>
              </article>

              <article className="ss-result-card">
                <span>Cross-sectional area</span>
                <strong>{formatNumber(result.area)}</strong>
                <small>mm²</small>
              </article>
            </div>

            <div className="ss-formula-panel">
              <h3>Formula reference</h3>

              <div className="ss-formula-grid">
                <div>
                  <span>Engineering stress</span>
                  <strong>σ = P / A</strong>
                </div>
                <div>
                  <span>Engineering strain</span>
                  <strong>ε = ΔL / L₀</strong>
                </div>
                <div>
                  <span>Young's modulus</span>
                  <strong>E = σ / ε</strong>
                </div>
              </div>

              <p>
                Stress = {formatNumber(result.stress)} MPa · Strain ={" "}
                {formatNumber(result.strain, 6)} · E ={" "}
                {formatNumber(result.youngsModulus)} MPa
              </p>
            </div>
          </section>
        )}

        <div className="ss-disclaimer">
          <strong>Engineering note:</strong> Young's modulus calculated here
          is the ratio of the entered engineering stress and strain. It
          represents elastic modulus only when the measurements are within
          the linear elastic region. This tool does not determine yield
          strength, ultimate tensile strength, fracture behaviour or material
          code compliance.
        </div>
      </div>
    </ToolWorkspace>
  );
}
