"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Calculator, Ruler, FileText, PenTool, Scaling, ArrowRightLeft,} from "lucide-react";

import { calculateDrawingDimension, formatDrawingValue, STANDARD_DRAWING_SCALES,
  DRAWING_SHEET_SIZES, ENGINEERING_LINE_TYPES, ENGINEERING_DRAWING_FORMULAS,
  type DrawingMode, type DrawingUnit,
} from "../engines/engineering-drawing";

import "./EngineeringDrawingHelper.scss";

export default function EngineeringDrawingHelper() {
  const [mode, setMode] =
    useState<DrawingMode>("actual-to-drawing");

  const [dimension, setDimension] = useState("1000");
  const [unit, setUnit] = useState<DrawingUnit>("mm");

  const [scaleLabel, setScaleLabel] = useState("1:2");
  const [customScale, setCustomScale] = useState(false);
  const [scaleNumerator, setScaleNumerator] = useState("1");
  const [scaleDenominator, setScaleDenominator] = useState("2");

  const calculation = useMemo(() => {
    return calculateDrawingDimension({
      mode,
      dimension: Number(dimension),
      unit,
      scaleNumerator: Number(scaleNumerator),
      scaleDenominator: Number(scaleDenominator),
    });
  }, [
    mode,
    dimension,
    unit,
    scaleNumerator,
    scaleDenominator,
  ]);

  const result = calculation.success ? calculation.data : null;

  const handleScaleChange = (value: string) => {
    setScaleLabel(value);

    const selectedScale = STANDARD_DRAWING_SCALES.find(
      (scale) => scale.label === value
    );

    if (selectedScale) {
      setScaleNumerator(String(selectedScale.numerator));
      setScaleDenominator(String(selectedScale.denominator));
    }
  };

  const handleCustomScale = () => {
    setCustomScale(true);
    setScaleLabel("Custom");
  };

  const resetCalculator = () => {
    setMode("actual-to-drawing");
    setDimension("1000");
    setUnit("mm");
    setScaleLabel("1:2");
    setCustomScale(false);
    setScaleNumerator("1");
    setScaleDenominator("2");
  };

  return (
    <div className="engineering-drawing-helper">
      <div className="engineering-drawing-helper__intro">
        <div>
          <span className="engineering-drawing-helper__eyebrow">
            ENGINEERING UTILITIES
          </span>
          <h2>Engineering Drawing Helper</h2>
          <p>
            Convert dimensions, select drawing scales and
            reference standard engineering drawing conventions.
          </p>
        </div>

        <button type="button"
          className="engineering-drawing-helper__reset"
          onClick={resetCalculator}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* CALCULATOR */}

      <div className="engineering-drawing-helper__layout">
        <section className="engineering-drawing-helper__panel">
          <div className="engineering-drawing-helper__panel-heading">
            <div className="engineering-drawing-helper__panel-icon">
              <Calculator size={19} />
            </div>

            <div>
              <h3>Drawing Scale Calculator</h3>
              <p>Configure your dimension and drawing scale.</p>
            </div>
          </div>

          <div className="engineering-drawing-helper__fields">
            <div className="engineering-drawing-helper__field">
              <label>Conversion Direction</label>

              <div className="engineering-drawing-helper__mode-buttons">
                <button
                  type="button"
                  className={ mode === "actual-to-drawing" ? "is-active" : ""}
                  onClick={() => setMode("actual-to-drawing")}>
                  Actual to Drawing
                </button>

                <button type="button"
                  className={ mode === "drawing-to-actual" ? "is-active" : ""}
                  onClick={() => setMode("drawing-to-actual")}
                >
                  Drawing to Actual
                </button>
              </div>
            </div>

            <div className="engineering-drawing-helper__field">
              <label htmlFor="drawing-dimension">
                {mode === "actual-to-drawing" ? "Actual Dimension" : "Measured Drawing Dimension"}
              </label>

              <div className="engineering-drawing-helper__input-group">
                <input
                  id="drawing-dimension"
                  type="number"
                  min="0"
                  step="any"
                  value={dimension}
                  onChange={(e) => setDimension(e.target.value)}
                  placeholder="Enter dimension"
                />

                <select
                  aria-label="Dimension unit"
                  value={unit}
                  onChange={(e) =>
                    setUnit(e.target.value as DrawingUnit)
                  }
                >
                  <option value="mm">mm</option>
                  <option value="cm">cm</option>
                  <option value="m">m</option>
                </select>
              </div>
            </div>

            <div className="engineering-drawing-helper__field">
              <label htmlFor="drawing-scale">
                Standard Drawing Scale
              </label>

              <select
                id="drawing-scale"
                value={customScale ? "Custom" : scaleLabel}
                onChange={(e) => {
                  if (e.target.value === "Custom") {
                    handleCustomScale();
                  } else {
                    setCustomScale(false);
                    handleScaleChange(e.target.value);
                  }
                }}
              >
                {STANDARD_DRAWING_SCALES.map((scale) => (
                  <option key={scale.label} value={scale.label}>
                    {scale.label} — {scale.description}
                  </option>
                ))}

                <option value="Custom">Custom Scale</option>
              </select>
            </div>

            {customScale && (
              <div className="engineering-drawing-helper__custom-scale">
                <div className="engineering-drawing-helper__field">
                  <label htmlFor="scale-numerator">
                    Scale Numerator
                  </label>

                  <input
                    id="scale-numerator"
                    type="number"
                    min="0"
                    step="any"
                    value={scaleNumerator}
                    onChange={(e) =>
                      setScaleNumerator(e.target.value)
                    }
                    placeholder="Numerator"
                  />
                </div>

                <div className="engineering-drawing-helper__scale-separator"> : </div>

                <div className="engineering-drawing-helper__field">
                  <label htmlFor="scale-denominator">
                    Scale Denominator
                  </label>

                  <input
                    id="scale-denominator"
                    type="number"
                    min="0"
                    step="any"
                    value={scaleDenominator}
                    onChange={(e) =>
                      setScaleDenominator(e.target.value)
                    }
                    placeholder="Denominator"
                  />
                </div>
              </div>
            )}

            {!customScale && (
              <div className="engineering-drawing-helper__scale-description">
                <Scaling size={15} />
                <span>
                  {
                    STANDARD_DRAWING_SCALES.find(
                      (scale) => scale.label === scaleLabel
                    )?.description
                  }
                </span>
              </div>
            )}
          </div>

          {calculation.success ? (
            <div className="engineering-drawing-helper__input-status">
              <ArrowRightLeft size={15} />
              Calculation updates automatically as you change inputs.
            </div>
          ) : (
            <div className="engineering-drawing-helper__error">
              {calculation.error.message}
            </div>
          )}
        </section>

        {/* RESULTS */}

        <section className="engineering-drawing-helper__results">
          <div className="engineering-drawing-helper__panel-heading">
            <div className="engineering-drawing-helper__panel-icon">
              <Ruler size={19} />
            </div>

            <div>
              <h3>Conversion Result</h3>
              <p>Your calculated dimension.</p>
            </div>
          </div>

          {result ? (
            <>
              <div className="engineering-drawing-helper__result-card">
                <span>
                  {mode === "actual-to-drawing" ? "Drawing Dimension" : "Actual Dimension"}
                </span>

                <strong>
                  {formatDrawingValue(result.resultDimension, 4)}
                </strong>

                <small>{result.resultUnit}</small>
              </div>

              <div className="engineering-drawing-helper__result-details">
                <div>
                  <span>Input Dimension</span>
                  <strong>
                    {formatDrawingValue(result.inputDimension, 4)}{" "}
                    {result.inputUnit}
                  </strong>
                </div>

                <div>
                  <span>Selected Scale</span>
                  <strong>{result.scale}</strong>
                </div>

                <div>
                  <span>Scale Factor</span>
                  <strong>
                    {formatDrawingValue(result.scaleFactor, 4)}
                  </strong>
                </div>

                <div>
                  <span>Conversion</span>
                  <strong>
                    {mode === "actual-to-drawing" ? "Reduction / Enlargement": "Actual Size Recovery"}
                  </strong>
                </div>
              </div>

              <div className="engineering-drawing-helper__formula">
                <span>Formula Applied</span>

                <strong>
                  {mode === "actual-to-drawing" ? ENGINEERING_DRAWING_FORMULAS.actualToDrawing : ENGINEERING_DRAWING_FORMULAS.drawingToActual}
                </strong>
              </div>
            </>
          ) : (
            <div className="engineering-drawing-helper__result-error">
              <Ruler size={26} />
              <p>{calculation.error.message}</p>
              <span>Correct the input values to continue.</span>
            </div>
          )}
        </section>
      </div>

      {/* SHEET SIZE REFERENCE */}

      <section className="engineering-drawing-helper__reference">
        <div className="engineering-drawing-helper__section-heading">
          <div className="engineering-drawing-helper__section-icon">
            <FileText size={19} />
          </div>

          <div>
            <h3>Standard Drawing Sheet Sizes</h3>
            <p>ISO A-series sheet dimensions.</p>
          </div>
        </div>

        <div className="engineering-drawing-helper__sheet-grid">
          {DRAWING_SHEET_SIZES.map((sheet) => (
            <div
              className="engineering-drawing-helper__sheet-card"
              key={sheet.name}
            >
              <strong>{sheet.name}</strong>

              <span>
                {sheet.width} × {sheet.height} mm
              </span>

              <small>
                {(sheet.width * sheet.height / 1_000_000).toFixed(3)}{" "}
                m²
              </small>
            </div>
          ))}
        </div>
      </section>

      {/* LINE TYPES */}

      <section className="engineering-drawing-helper__reference">
        <div className="engineering-drawing-helper__section-heading">
          <div className="engineering-drawing-helper__section-icon">
            <PenTool size={19} />
          </div>

          <div>
            <h3>Engineering Line Types</h3>
            <p>Common technical drawing line conventions.</p>
          </div>
        </div>

        <div className="engineering-drawing-helper__line-list">
          {ENGINEERING_LINE_TYPES.map((line) => (
            <div
              className="engineering-drawing-helper__line-item"
              key={line.name}
            >
              <div className="engineering-drawing-helper__line-preview">
                <span
                  className={`engineering-drawing-helper__line-sample engineering-drawing-helper__line-sample--${line.pattern}`}
                />
              </div>

              <div>
                <strong>{line.name}</strong>
                <span>{line.purpose}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="engineering-drawing-helper__note">
        <strong>Engineering note:</strong> Drawing scales represent the
        ratio of drawing size to actual object size. For example,
        1:2 means the drawing is half the actual size, while 2:1 means
        the drawing is twice the actual size. Always follow the
        applicable drawing standard and project requirements.
      </div>
    </div>
  );
}
