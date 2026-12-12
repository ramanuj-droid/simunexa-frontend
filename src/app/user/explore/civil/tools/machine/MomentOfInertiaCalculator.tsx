
"use client";

import { useMemo, useState } from "react";
import ToolWorkspace from "../components/ToolWorkspace";
import {
  calculateMomentOfInertia,
  type SectionShape,
} from "../engines/moment-of-inertia-calculator";
import "./MomentOfInertiaCalculator.scss";

const shapeOptions: {
  value: SectionShape;
  label: string;
}[] = [
  { value: "rectangle", label: "Solid Rectangle" },
  { value: "circle", label: "Solid Circle" },
  { value: "triangle", label: "Solid Triangle" },
  { value: "hollow-rectangle", label: "Hollow Rectangle" },
  { value: "hollow-circle", label: "Hollow Circle" },
];

const initialDimensions = {
  width: "200",
  height: "300",
  diameter: "200",
  innerWidth: "140",
  innerHeight: "220",
  innerDiameter: "120",
};

const formatNumber = (value: number, decimals = 2) =>
  value.toLocaleString("en-IN", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  });

function SectionDiagram({ shape }: { shape: SectionShape }) {
  const common = {
    fill: "#dbeafe",
    stroke: "#2563eb",
    strokeWidth: 2.5,
  };

  return (
    <div className="mi-diagram">
      <div className="mi-diagram-heading">
        <span>Cross-section visualization</span>
        <span className="mi-diagram-tag">Centroidal axes</span>
      </div>

      <svg
        viewBox="0 0 340 250"
        role="img"
        aria-label={`${shape} cross-section with centroidal X and Y axes`}
        className="mi-section-svg"
      >
        <defs>
          <pattern
            id="mi-hatch"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="7"
              stroke="#93c5fd"
              strokeWidth="2"
            />
          </pattern>
        </defs>

        {/* Centroidal reference axes */}
        <line
          x1="35"
          y1="125"
          x2="305"
          y2="125"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />
        <line
          x1="170"
          y1="25"
          x2="170"
          y2="225"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeDasharray="6 5"
        />

        {shape === "rectangle" && (
          <rect x="90" y="45" width="160" height="160" {...common} />
        )}

        {shape === "circle" && (
          <circle cx="170" cy="125" r="78" {...common} />
        )}

        {shape === "triangle" && (
          <polygon
            points="170,38 75,195 265,195"
            {...common}
          />
        )}

        {shape === "hollow-rectangle" && (
          <>
            <rect x="80" y="40" width="180" height="170" {...common} />
            <rect
              x="125"
              y="82"
              width="90"
              height="86"
              fill="white"
              stroke="#2563eb"
              strokeWidth="2"
            />
          </>
        )}

        {shape === "hollow-circle" && (
          <>
            <circle cx="170" cy="125" r="85" {...common} />
            <circle
              cx="170"
              cy="125"
              r="48"
              fill="white"
              stroke="#2563eb"
              strokeWidth="2.5"
            />
          </>
        )}

        {/* Centroid */}
        <circle
          cx="170"
          cy="125"
          r="4"
          fill="#f97316"
          stroke="white"
          strokeWidth="1.5"
        />

        <text x="298" y="116" fontSize="11" fill="#475569">
          X
        </text>
        <text x="181" y="31" fontSize="11" fill="#475569">
          Y
        </text>
        <text x="180" y="143" fontSize="10" fill="#ea580c">
          C
        </text>
      </svg>

      <div className="mi-axis-legend">
        <span>
          <i className="mi-axis-dot mi-axis-x" /> X–X axis
        </span>
        <span>
          <i className="mi-axis-dot mi-axis-y" /> Y–Y axis
        </span>
        <span>
          <i className="mi-axis-dot mi-axis-center" /> Centroid
        </span>
      </div>

      <p className="mi-diagram-note">
        Diagram is illustrative and not drawn to the entered dimensions.
      </p>
    </div>
  );
}

export default function MomentOfInertiaCalculator() {
  const [shape, setShape] = useState<SectionShape>("rectangle");
  const [dimensions, setDimensions] = useState(initialDimensions);
  const [result, setResult] = useState<ReturnType<
    typeof calculateMomentOfInertia
  > | null>(null);
  const [error, setError] = useState("");

  const updateDimension = (
    field: keyof typeof initialDimensions,
    value: string
  ) => {
    setDimensions((previous) => ({
      ...previous,
      [field]: value,
    }));
    setResult(null);
    setError("");
  };

  const calculate = () => {
    const response = calculateMomentOfInertia({
      shape,
      width: Number(dimensions.width),
      height: Number(dimensions.height),
      diameter: Number(dimensions.diameter),
      innerWidth: Number(dimensions.innerWidth),
      innerHeight: Number(dimensions.innerHeight),
      innerDiameter: Number(dimensions.innerDiameter),
    });

    if (!response.success) {
      setResult(null);
      setError(response.message || "Calculation failed.");
      return;
    }

    setError("");
    setResult(response);
  };

  const reset = () => {
    setShape("rectangle");
    setDimensions(initialDimensions);
    setResult(null);
    setError("");
  };

  const fields = useMemo(() => {
    switch (shape) {
      case "rectangle":
        return [
          { key: "width" as const, label: "Width (b)", unit: "mm" },
          { key: "height" as const, label: "Height (h)", unit: "mm" },
        ];

      case "circle":
        return [
          { key: "diameter" as const, label: "Diameter (d)", unit: "mm" },
        ];

      case "triangle":
        return [
          { key: "width" as const, label: "Base (b)", unit: "mm" },
          { key: "height" as const, label: "Height (h)", unit: "mm" },
        ];

      case "hollow-rectangle":
        return [
          { key: "width" as const, label: "Outer width (b)", unit: "mm" },
          { key: "height" as const, label: "Outer height (h)", unit: "mm" },
          {
            key: "innerWidth" as const,
            label: "Inner width (bi)",
            unit: "mm",
          },
          {
            key: "innerHeight" as const,
            label: "Inner height (hi)",
            unit: "mm",
          },
        ];

      case "hollow-circle":
        return [
          {
            key: "diameter" as const,
            label: "Outer diameter (D)",
            unit: "mm",
          },
          {
            key: "innerDiameter" as const,
            label: "Inner diameter (d)",
            unit: "mm",
          },
        ];
    }
  }, [shape]);

  return (
    <ToolWorkspace
      type="calculator"
      category="Structural Engineering"
      title="Moment of Inertia Calculator"
      description="Calculate the centroidal second moment of area for common civil engineering cross-sections."
      onReset={reset}
    >
      <div className="moment-inertia-calculator">
        <div className="mi-main-grid">
          <section className="mi-panel mi-input-panel">
            <div className="mi-panel-heading">
              <div>
                <span className="mi-eyebrow">SECTION PARAMETERS</span>
                <h2>Cross-section inputs</h2>
                <p>Select a section and enter its dimensions.</p>
              </div>
              <span className="mi-panel-icon">∑</span>
            </div>

            <div className="mi-field-group">
              <label htmlFor="mi-shape">Section shape</label>
              <select
                id="mi-shape"
                value={shape}
                onChange={(event) => {
                  setShape(event.target.value as SectionShape);
                  setResult(null);
                  setError("");
                }}
              >
                {shapeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="mi-dimensions-heading">
              <h3>Dimensions</h3>
              <span>All values in mm</span>
            </div>

            <div className="mi-fields-grid">
              {fields.map((field) => (
                <div className="mi-field-group" key={field.key}>
                  <label htmlFor={`mi-${field.key}`}>
                    {field.label}
                  </label>
                  <div className="mi-input-with-unit">
                    <input
                      id={`mi-${field.key}`}
                      type="number"
                      min="0"
                      step="any"
                      value={dimensions[field.key]}
                      onChange={(event) =>
                        updateDimension(field.key, event.target.value)
                      }
                    />
                    <span>{field.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            {shape === "triangle" && (
              <div className="mi-info-note">
                <span>i</span>
                <p>
                  The vertical axis calculation assumes an isosceles triangle.
                  For an asymmetric triangle, the vertex coordinates are also
                  required.
                </p>
              </div>
            )}

            {error && (
              <div className="mi-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="button"
              className="mi-calculate-btn"
              onClick={calculate}
            >
              Calculate Moment of Inertia
              <span>→</span>
            </button>
          </section>

          <section className="mi-panel mi-visual-panel">
            <SectionDiagram shape={shape} />

            <div className="mi-visual-description">
              <h3>Understanding the section</h3>
              <p>
                The second moment of area measures how a cross-section's area
                is distributed around a reference axis. It is used in beam
                bending and structural analysis.
              </p>
            </div>
          </section>
        </div>

        {result?.success && result.result && (
          <section className="mi-results">
            <div className="mi-results-heading">
              <div>
                <span className="mi-eyebrow">CALCULATION OUTPUT</span>
                <h2>Moment of inertia results</h2>
                <p>Centroidal second moment of area</p>
              </div>
              <span className="mi-success-label">Calculated</span>
            </div>

            <div className="mi-result-grid">
              <article className="mi-result-card mi-result-primary">
                <span>Moment of inertia about X–X</span>
                <strong>{formatNumber(result.result.ix)}</strong>
                <small>mm⁴</small>
                <div className="mi-result-symbol">Ix</div>
              </article>

              <article className="mi-result-card mi-result-primary">
                <span>Moment of inertia about Y–Y</span>
                <strong>{formatNumber(result.result.iy)}</strong>
                <small>mm⁴</small>
                <div className="mi-result-symbol">Iy</div>
              </article>

              <article className="mi-result-card">
                <span>Cross-sectional area</span>
                <strong>{formatNumber(result.result.area)}</strong>
                <small>mm²</small>
              </article>

              <article className="mi-result-card">
                <span>Polar moment (J)</span>
                <strong>{formatNumber(result.result.polarMoment)}</strong>
                <small>mm⁴</small>
              </article>

              <article className="mi-result-card">
                <span>Radius of gyration (X)</span>
                <strong>
                  {formatNumber(result.result.radiusOfGyrationX)}
                </strong>
                <small>mm</small>
              </article>

              <article className="mi-result-card">
                <span>Radius of gyration (Y)</span>
                <strong>
                  {formatNumber(result.result.radiusOfGyrationY)}
                </strong>
                <small>mm</small>
              </article>
            </div>

            <div className="mi-formula-panel">
              <h3>Formula reference</h3>
              <div className="mi-formula-grid">
                <div>
                  <span>About X–X axis</span>
                  <strong>{result.result.formulaX}</strong>
                </div>
                <div>
                  <span>About Y–Y axis</span>
                  <strong>{result.result.formulaY}</strong>
                </div>
              </div>
              <p>{result.result.assumption}</p>
            </div>
          </section>
        )}

        <div className="mi-disclaimer">
          <strong>Engineering note:</strong> This calculator provides
          educational geometric properties for idealized sections. It does not
          perform structural design, code checks, or member capacity
          verification.
        </div>
      </div>
    </ToolWorkspace>
  );
}
