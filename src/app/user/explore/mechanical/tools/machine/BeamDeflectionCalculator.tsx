
"use client";

import { useMemo, useState } from "react";
import { Activity, RotateCcw, Calculator, Ruler, Gauge, MoveHorizontal, Scale,} from "lucide-react";

import {
  calculateBeamDeflection,
  formatBeamValue,
  BEAM_DEFLECTION_FORMULAS,
  type BeamSupport,
  type BeamLoadType,
  type ForceUnit,
  type LengthUnit,
  type ModulusUnit,
  type InertiaUnit,
} from "../engines/beam-deflection";

import "./BeamDeflectionCalculator.scss";

export default function BeamDeflectionCalculator() {
  const [support, setSupport] =
    useState<BeamSupport>("simply-supported");

  const [loadType, setLoadType] =
    useState<BeamLoadType>("point-load");

  const [load, setLoad] = useState("1000");
  const [loadUnit, setLoadUnit] = useState<ForceUnit>("N");

  const [length, setLength] = useState("3000");
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>("mm");

  const [youngsModulus, setYoungsModulus] =
    useState("200");

  const [modulusUnit, setModulusUnit] =
    useState<ModulusUnit>("GPa");

  const [momentOfInertia, setMomentOfInertia] =
    useState("8e6");

  const [inertiaUnit, setInertiaUnit] =
    useState<InertiaUnit>("mm4");

  const calculation = useMemo(() => {
    return calculateBeamDeflection({
      support,
      loadType,
      load: Number(load),
      loadUnit,
      length: Number(length),
      lengthUnit,
      youngsModulus: Number(youngsModulus),
      modulusUnit,
      momentOfInertia: Number(momentOfInertia),
      inertiaUnit,
    });
  }, [
    support,
    loadType,
    load,
    loadUnit,
    length,
    lengthUnit,
    youngsModulus,
    modulusUnit,
    momentOfInertia,
    inertiaUnit,
  ]);

  const result = calculation.success
    ? calculation.data
    : null;

  const resetCalculator = () => {
    setSupport("simply-supported");
    setLoadType("point-load");
    setLoad("1000");
    setLoadUnit("N");
    setLength("3000");
    setLengthUnit("mm");
    setYoungsModulus("200");
    setModulusUnit("GPa");
    setMomentOfInertia("8e6");
    setInertiaUnit("mm4");
  };

  const formulas = {
    "simply-supported-point":
      BEAM_DEFLECTION_FORMULAS.simplySupportedPoint,
    "simply-supported-udl":
      BEAM_DEFLECTION_FORMULAS.simplySupportedUDL,
    "cantilever-point":
      BEAM_DEFLECTION_FORMULAS.cantileverPoint,
    "cantilever-udl":
      BEAM_DEFLECTION_FORMULAS.cantileverUDL,
  };

  const formulaKey =
    `${support}-${loadType}` as keyof typeof formulas;

  const activeFormula = formulas[formulaKey];

  return (
    <div className="beam-deflection-calculator">
      <div className="beam-deflection-calculator__intro">
        <div>
          <span className="beam-deflection-calculator__eyebrow">
            ENGINEERING MECHANICS
          </span>

          <h2>Beam Deflection Analysis</h2>

          <p>
            Calculate beam deflection, slope, bending moment
            and support reactions under standard loading conditions.
          </p>
        </div>

        <button
          type="button"
          className="beam-deflection-calculator__reset"
          onClick={resetCalculator}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="beam-deflection-calculator__layout">
        {/* INPUT PANEL */}

        <section className="beam-deflection-calculator__panel">
          <div className="beam-deflection-calculator__panel-heading">
            <div className="beam-deflection-calculator__panel-icon">
              <Calculator size={19} />
            </div>

            <div>
              <h3>Beam Parameters</h3>
              <p>Configure the beam and applied loading.</p>
            </div>
          </div>

          <div className="beam-deflection-calculator__fields">
            <div className="beam-deflection-calculator__field">
              <label htmlFor="beam-support">
                Support Condition
              </label>

              <select
                id="beam-support"
                value={support}
                onChange={(e) =>
                  setSupport(e.target.value as BeamSupport)
                }
              >
                <option value="simply-supported">
                  Simply Supported Beam
                </option>
                <option value="cantilever">
                  Cantilever Beam
                </option>
              </select>
            </div>

            <div className="beam-deflection-calculator__field">
              <label htmlFor="beam-load-type">
                Loading Condition
              </label>

              <select
                id="beam-load-type"
                value={loadType}
                onChange={(e) =>
                  setLoadType(e.target.value as BeamLoadType)
                }
              >
                <option value="point-load">
                  Point Load
                </option>
                <option value="udl">
                  Uniformly Distributed Load (UDL)
                </option>
              </select>

              <span className="beam-deflection-calculator__hint">
                {loadType === "point-load"
                  ? support === "cantilever"
                    ? "Point load is applied at the free end."
                    : "Point load is applied at the beam centre."
                  : "UDL acts over the entire beam span."}
              </span>
            </div>

            <div className="beam-deflection-calculator__field">
              <label htmlFor="beam-load">
                {loadType === "point-load"
                  ? "Applied Point Load (P)"
                  : "Total Distributed Load (W)"}
              </label>

              <div className="beam-deflection-calculator__input-group">
                <input
                  id="beam-load"
                  type="number"
                  min="0"
                  step="any"
                  value={load}
                  onChange={(e) => setLoad(e.target.value)}
                  placeholder="Enter load"
                />

                <select
                  aria-label="Load unit"
                  value={loadUnit}
                  onChange={(e) =>
                    setLoadUnit(e.target.value as ForceUnit)
                  }
                >
                  <option value="N">N</option>
                  <option value="kN">kN</option>
                </select>
              </div>

              <span className="beam-deflection-calculator__hint">
                For UDL, enter the total load over the entire span,
                not load per unit length.
              </span>
            </div>

            <div className="beam-deflection-calculator__field">
              <label htmlFor="beam-length">
                Beam Length (L)
              </label>

              <div className="beam-deflection-calculator__input-group">
                <input
                  id="beam-length"
                  type="number"
                  min="0"
                  step="any"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="Enter beam length"
                />

                <select
                  aria-label="Beam length unit"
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

            <div className="beam-deflection-calculator__field">
              <label htmlFor="beam-modulus">
                Young's Modulus (E)
              </label>

              <div className="beam-deflection-calculator__input-group">
                <input
                  id="beam-modulus"
                  type="number"
                  min="0"
                  step="any"
                  value={youngsModulus}
                  onChange={(e) =>
                    setYoungsModulus(e.target.value)
                  }
                  placeholder="Enter modulus"
                />

                <select
                  aria-label="Young's modulus unit"
                  value={modulusUnit}
                  onChange={(e) =>
                    setModulusUnit(e.target.value as ModulusUnit)
                  }
                >
                  <option value="GPa">GPa</option>
                  <option value="MPa">MPa</option>
                </select>
              </div>
            </div>

            <div className="beam-deflection-calculator__field">
              <label htmlFor="beam-inertia">
                Moment of Inertia (I)
              </label>

              <div className="beam-deflection-calculator__input-group">
                <input
                  id="beam-inertia"
                  type="number"
                  min="0"
                  step="any"
                  value={momentOfInertia}
                  onChange={(e) =>
                    setMomentOfInertia(e.target.value)
                  }
                  placeholder="Enter moment of inertia"
                />

                <select
                  aria-label="Moment of inertia unit"
                  value={inertiaUnit}
                  onChange={(e) =>
                    setInertiaUnit(e.target.value as InertiaUnit)
                  }
                >
                  <option value="mm4">mm⁴</option>
                  <option value="m4">m⁴</option>
                </select>
              </div>

              <span className="beam-deflection-calculator__hint">
                Use the second moment of area about the
                beam's bending axis.
              </span>
            </div>
          </div>

          {calculation.success ? (
            <div className="beam-deflection-calculator__input-status">
              <Activity size={15} />
              Results update automatically when parameters change.
            </div>
          ) : (
            <div className="beam-deflection-calculator__error">
              {calculation.error.message}
            </div>
          )}
        </section>

        {/* RESULTS PANEL */}

        <section className="beam-deflection-calculator__results">
          <div className="beam-deflection-calculator__panel-heading">
            <div className="beam-deflection-calculator__panel-icon">
              <Gauge size={19} />
            </div>

            <div>
              <h3>Analysis Results</h3>
              <p>Calculated beam response.</p>
            </div>
          </div>

          {result ? (
            <>
              <div className="beam-deflection-calculator__result-grid">
                <div className="beam-deflection-calculator__result-card beam-deflection-calculator__result-card--highlight">
                  <span>Maximum Deflection</span>
                  <strong>
                    {formatBeamValue(result.maximumDeflection, 6)}
                  </strong>
                  <small>mm</small>
                </div>

                <div className="beam-deflection-calculator__result-card">
                  <span>Maximum Slope</span>
                  <strong>
                    {formatBeamValue(result.maximumSlope, 8)}
                  </strong>
                  <small>Radians</small>
                </div>

                <div className="beam-deflection-calculator__result-card">
                  <span>Maximum Bending Moment</span>
                  <strong>
                    {formatBeamValue(
                      result.maximumBendingMoment / 1000,
                      4
                    )}
                  </strong>
                  <small>kN·m</small>
                </div>

                <div className="beam-deflection-calculator__result-card">
                  <span>Deflection Direction</span>
                  <strong className="beam-deflection-calculator__direction">
                    {result.deflectionType}
                  </strong>
                  <small>Under applied loading</small>
                </div>
              </div>

              <div className="beam-deflection-calculator__reaction-section">
                <div className="beam-deflection-calculator__reaction-heading">
                  <Scale size={17} />
                  <h4>Support Reactions</h4>
                </div>

                {result.leftReaction !== null &&
                result.rightReaction !== null ? (
                  <div className="beam-deflection-calculator__reaction-grid">
                    <div>
                      <span>Left Support (RA)</span>
                      <strong>
                        {formatBeamValue(
                          result.leftReaction / 1000,
                          4
                        )}{" "}
                        kN
                      </strong>
                    </div>

                    <div>
                      <span>Right Support (RB)</span>
                      <strong>
                        {formatBeamValue(
                          result.rightReaction / 1000,
                          4
                        )}{" "}
                        kN
                      </strong>
                    </div>
                  </div>
                ) : (
                  <p className="beam-deflection-calculator__reaction-note">
                    For a cantilever, the fixed support carries
                    the full vertical load. Its reaction force is{" "}
                    {formatBeamValue(result.loadInN / 1000, 4)} kN.
                  </p>
                )}
              </div>

              <div className="beam-deflection-calculator__deformation">
                <div className="beam-deflection-calculator__deformation-icon">
                  <MoveHorizontal size={19} />
                </div>

                <div>
                  <span>Beam Configuration</span>
                  <strong>{result.supportLabel}</strong>
                </div>

                <div className="beam-deflection-calculator__deformation-value">
                  {result.loadLabel}
                </div>
              </div>
            </>
          ) : (
            <div className="beam-deflection-calculator__result-error">
              <Activity size={25} />
              <p>{calculation.error.message}</p>
              <span>Correct the input values to calculate results.</span>
            </div>
          )}
        </section>
      </div>

      {/* FORMULA SECTION */}

      <section className="beam-deflection-calculator__formulas">
        <div className="beam-deflection-calculator__formula-heading">
          <div>
            <h3>Formula Used</h3>
            <p>Euler–Bernoulli beam theory</p>
          </div>

          <span>{result?.supportLabel ?? "Beam Analysis"}</span>
        </div>

        <div className="beam-deflection-calculator__active-formula">
          <span>Maximum deflection</span>
          <strong>{activeFormula}</strong>
        </div>

        <div className="beam-deflection-calculator__formula-info">
          <div>
            <span>P</span>
            <small>Point load (N)</small>
          </div>

          <div>
            <span>w</span>
            <small>UDL intensity (N/mm)</small>
          </div>

          <div>
            <span>L</span>
            <small>Beam length (mm)</small>
          </div>

          <div>
            <span>E</span>
            <small>Young's modulus (N/mm²)</small>
          </div>

          <div>
            <span>I</span>
            <small>Second moment of area (mm⁴)</small>
          </div>
        </div>
      </section>

      <div className="beam-deflection-calculator__note">
        <strong>Engineering note:</strong> Point loads are assumed to act
        at the centre of a simply supported beam or at the free end of a
        cantilever. UDL is assumed to cover the entire beam span.
        Deflection and slope are calculated using linear elastic
        Euler–Bernoulli beam theory.
      </div>
    </div>
  );
}
