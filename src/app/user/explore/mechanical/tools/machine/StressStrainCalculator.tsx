"use client";

import { useMemo, useState } from "react";
import { Activity, RotateCcw, Calculator, Ruler, Gauge, MoveHorizontal,} from "lucide-react";
import { calculateStressStrain, formatEngineeringValue, STRESS_STRAIN_FORMULAS, type ForceUnit, type AreaUnit, type LengthUnit,} from "../engines/stress-strain";
import "./StressStrainCalculator.scss";

export default function StressStrainCalculator() {
  const [force, setForce] = useState("10000");
  const [forceUnit, setForceUnit] = useState<ForceUnit>("N");

  const [area, setArea] = useState("100");
  const [areaUnit, setAreaUnit] = useState<AreaUnit>("mm2");

  const [originalLength, setOriginalLength] = useState("2000");
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>("mm");

  const [changeInLength, setChangeInLength] = useState("1");
  const [extensionUnit, setExtensionUnit] = useState<LengthUnit>("mm");

  const calculation = useMemo(() => {
    return calculateStressStrain({
      force: Number(force),
      forceUnit,
      area: Number(area),
      areaUnit,
      originalLength: Number(originalLength),
      lengthUnit,
      changeInLength: Number(changeInLength),
      extensionUnit,
    });
  }, [
    force,
    forceUnit,
    area,
    areaUnit,
    originalLength,
    lengthUnit,
    changeInLength,
    extensionUnit,
  ]);

  const result = calculation.success
    ? calculation.data
    : null;

  const resetCalculator = () => {
    setForce("10000");
    setForceUnit("N");
    setArea("100");
    setAreaUnit("mm2");
    setOriginalLength("2000");
    setLengthUnit("mm");
    setChangeInLength("1");
    setExtensionUnit("mm");
  };

  const formatResult = (value: number | null) =>
    formatEngineeringValue(value, 4);

  return (
    <div className="stress-strain-calculator">
      <div className="stress-strain-calculator__intro">
        <div>
          <span className="stress-strain-calculator__eyebrow">
            ENGINEERING MECHANICS
          </span>
          <h2>Stress & Strain Analysis</h2>
          <p>
            Calculate normal stress, strain and Young's modulus
            for an axially loaded member.
          </p>
        </div>

        <button type="button" className="stress-strain-calculator__reset" onClick={resetCalculator}>
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="stress-strain-calculator__layout">
        <section className="stress-strain-calculator__panel">
          <div className="stress-strain-calculator__panel-heading">
            <div className="stress-strain-calculator__panel-icon">
              <Calculator size={19} />
            </div>

            <div>
              <h3>Input Parameters</h3>
              <p>Enter the material and loading details.</p>
            </div>
          </div>

          <div className="stress-strain-calculator__fields">
            <div className="stress-strain-calculator__field">
              <label htmlFor="ss-force">Applied Force (F)</label>

              <div className="stress-strain-calculator__input-group">
                <input
                  id="ss-force"
                  type="number"
                  step="any"
                  value={force}
                  onChange={(e) => setForce(e.target.value)}
                  placeholder="Enter force"
                />

                <select aria-label="Force unit" value={forceUnit}
                  onChange={(e) =>setForceUnit(e.target.value as ForceUnit)}>
                  <option value="N">N</option>
                  <option value="kN">kN</option>
                </select>
              </div>
            </div>

            <div className="stress-strain-calculator__field">
              <label htmlFor="ss-area">
                Cross-sectional Area (A)
              </label>

              <div className="stress-strain-calculator__input-group">
                <input id="ss-area"type="number" step="any" min="0"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Enter area"
                />

                <select
                  aria-label="Area unit"
                  value={areaUnit}
                  onChange={(e) =>
                    setAreaUnit(e.target.value as AreaUnit)
                  }
                >
                  <option value="mm2">mm²</option>
                  <option value="m2">m²</option>
                </select>
              </div>
            </div>

            <div className="stress-strain-calculator__field">
              <label htmlFor="ss-length">
                Original Length (L)
              </label>

              <div className="stress-strain-calculator__input-group">
                <input id="ss-length" type="number" step="any" min="0"
                  value={originalLength}
                  onChange={(e) =>
                    setOriginalLength(e.target.value)
                  }
                  placeholder="Enter original length"
                />

                <select
                  aria-label="Original length unit"
                  value={lengthUnit}
                  onChange={(e) =>
                    setLengthUnit(e.target.value as LengthUnit)
                  }
                >
                  <option value="mm">mm</option>
                  <option value="m">m</option>
                </select>
              </div>
            </div>

            <div className="stress-strain-calculator__field">
              <label htmlFor="ss-extension">
                Change in Length (ΔL)
              </label>

              <div className="stress-strain-calculator__input-group">
                <input
                  id="ss-extension"
                  type="number"
                  step="any"
                  value={changeInLength}
                  onChange={(e) =>
                    setChangeInLength(e.target.value)
                  }
                  placeholder="Enter deformation"
                />

                <select
                  aria-label="Change in length unit"
                  value={extensionUnit}
                  onChange={(e) =>
                    setExtensionUnit(e.target.value as LengthUnit)
                  }
                >
                  <option value="mm">mm</option>
                  <option value="m">m</option>
                </select>
              </div>

              <span className="stress-strain-calculator__hint">
                Positive = elongation, negative = shortening.
              </span>
            </div>
          </div>

          {calculation.success ? (
            <div className="stress-strain-calculator__input-status">
              <Activity size={15} />
              Results update automatically as you change inputs.
            </div>
          ) : (
            <div className="stress-strain-calculator__error">
              {calculation.error.message}
            </div>
          )}
        </section>

        <section className="stress-strain-calculator__results">
          <div className="stress-strain-calculator__panel-heading">
            <div className="stress-strain-calculator__panel-icon">
              <Gauge size={19} />
            </div>

            <div>
              <h3>Calculation Results</h3>
              <p>Calculated mechanical properties.</p>
            </div>
          </div>

          {result ? (
            <>
              <div className="stress-strain-calculator__result-grid">
                <div className="stress-strain-calculator__result-card">
                  <span>Normal Stress</span>
                  <strong>
                    {formatResult(result.stress)}
                  </strong>
                  <small>MPa (N/mm²)</small>
                </div>

                <div className="stress-strain-calculator__result-card">
                  <span>Normal Strain</span>
                  <strong>
                    {formatResult(result.strain)}
                  </strong>
                  <small>Dimensionless</small>
                </div>

                <div className="stress-strain-calculator__result-card">
                  <span>Strain Percentage</span>
                  <strong>
                    {formatResult(result.strainPercentage)}
                  </strong>
                  <small>%</small>
                </div>

                <div className="stress-strain-calculator__result-card stress-strain-calculator__result-card--highlight">
                  <span>Young's Modulus</span>
                  <strong>
                    {formatResult(result.youngsModulus)}
                  </strong>
                  <small>MPa</small>
                </div>
              </div>

              <div className="stress-strain-calculator__deformation">
                <div className="stress-strain-calculator__deformation-icon">
                  <MoveHorizontal size={19} />
                </div>

                <div>
                  <span>Deformation Type</span>
                  <strong>{result.deformationType}</strong>
                </div>

                <div className="stress-strain-calculator__deformation-value">
                  {formatResult(result.elongation)} mm
                </div>
              </div>

              <div className="stress-strain-calculator__stress-type">
                <Ruler size={16} />
                <span>{result.stressType}</span>
              </div>
            </>
          ) : (
            <div className="stress-strain-calculator__result-error">
              <Activity size={25} />
              <p>{calculation.error.message}</p>
              <span>Correct the input values to calculate results.</span>
            </div>
          )}
        </section>
      </div>

      <section className="stress-strain-calculator__formulas">
        <div className="stress-strain-calculator__formula-heading">
          <h3>Formulas Used</h3>
          <span>Fundamental Mechanics</span>
        </div>

        <div className="stress-strain-calculator__formula-grid">
          <div>
            <span>Normal Stress</span>
            <strong>{STRESS_STRAIN_FORMULAS.stress}</strong>
            <small>Force divided by cross-sectional area</small>
          </div>

          <div>
            <span>Normal Strain</span>
            <strong>{STRESS_STRAIN_FORMULAS.strain}</strong>
            <small>Change in length divided by original length</small>
          </div>

          <div>
            <span>Young's Modulus</span>
            <strong>{STRESS_STRAIN_FORMULAS.youngsModulus}</strong>
            <small>Stress divided by strain</small>
          </div>
        </div>
      </section>

      <div className="stress-strain-calculator__note">
        <strong>Engineering note:</strong> Young's modulus is calculated
        from the supplied stress and strain. It is undefined when
        strain is zero. The calculation assumes uniform axial loading
        and a constant cross-sectional area.
      </div>
    </div>
  );
}
