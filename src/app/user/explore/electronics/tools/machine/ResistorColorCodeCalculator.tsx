"use client";

import { useMemo, useState } from "react";

import { Calculator, RotateCcw, Info, CheckCircle2, Palette,} from "lucide-react";

import {
  calculateResistorColorCode, resistorColors,
  type ResistorBandCount, type ResistorColor,
} from "../engines/resistor-color-code";

import "./ResistorColorCodeCalculator.scss";

const defaultBands: Record<ResistorBandCount, ResistorColor[]> = {
  4: ["brown", "black", "red", "gold"],
  5: ["brown", "black", "black", "red", "brown"],
  6: ["brown", "black", "black", "red", "brown", "brown"],
};

const bandLabels = [ "First digit", "Second digit", "Third digit", "Multiplier", "Tolerance", "Temperature coefficient",];

const getAvailableColors = (index: number): ResistorColor[] => {
  if (index <= 2) {
    return resistorColors
      .filter((color) =>
        [ "black", "brown", "red", "orange", "yellow",
          "green", "blue", "violet", "gray", "white",
        ].includes(color.name)
      )
      .map((color) => color.name);
  }

  if (index === 3) {
    return resistorColors
      .filter((color) => color.name !== "none")
      .map((color) => color.name);
  }

  if (index === 4) {
    return resistorColors
      .filter((color) =>
        ["brown", "red", "green", "blue", "violet", "gray", "gold", "silver", "none"].includes(
          color.name
        )
      )
      .map((color) => color.name);
  }

  return resistorColors
    .filter((color) =>
      ["brown", "red", "orange", "yellow", "green", "blue", "violet"].includes(
        color.name
      )
    )
    .map((color) => color.name);
};

export default function ResistorColorCodeCalculator() {
  const [bandCount, setBandCount] = useState<ResistorBandCount>(4);
  const [bands, setBands] = useState<ResistorColor[]>(defaultBands[4]);

  const result = useMemo(() => {
    try {
      return {
        data: calculateResistorColorCode({ bandCount, bands }),
        error: null,
      };
    } catch (error) {
      return {
        data: null,
        error:
          error instanceof Error
            ? error.message
            : "Unable to calculate resistance.",
      };
    }
  }, [bandCount, bands]);

  const updateBand = (index: number, color: ResistorColor) => {
    setBands((previous) =>
      previous.map((band, currentIndex) =>
        currentIndex === index ? color : band
      )
    );
  };

  const handleBandCountChange = (count: ResistorBandCount) => {
    setBandCount(count);
    setBands([...defaultBands[count]]);
  };

  const handleReset = () => {
    setBandCount(4);
    setBands([...defaultBands[4]]);
  };

  return (
    <section className="resistor-calculator">
      {/* Introduction */}
      <div className="resistor-calculator__intro">
        <div className="resistor-calculator__intro-icon">
          <Palette size={22} />
        </div>

        <div>
          <h2>Resistor Color Code Calculator</h2>
          <p>
            Select resistor band colors to calculate resistance,
            tolerance, and temperature coefficient.
          </p>
        </div>

        <button
          type="button"
          className="resistor-calculator__reset"
          onClick={handleReset}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      {/* Band Count */}
      <div className="resistor-calculator__panel">
        <div className="resistor-calculator__section-heading">
          <h3>Resistor Configuration</h3>
          <span>Select band count</span>
        </div>

        <div className="resistor-calculator__band-options">
          {([4, 5, 6] as ResistorBandCount[]).map((count) => (
            <button
              type="button"
              key={count}
              className={`resistor-calculator__band-option ${
                bandCount === count ? "is-active" : ""
              }`}
              onClick={() => handleBandCountChange(count)}
              aria-pressed={bandCount === count}
            >
              {count} Band
            </button>
          ))}
        </div>
      </div>

      {/* Resistor Preview */}
      <div className="resistor-calculator__panel">
        <div className="resistor-calculator__section-heading">
          <h3>Resistor Preview</h3>
          <span>Live color visualization</span>
        </div>

        <div className="resistor-calculator__preview">
          <div className="resistor-calculator__wire" />

          <div className="resistor-calculator__body">
            <div className="resistor-calculator__bands">
              {bands.map((band, index) => {
                const color = resistorColors.find(
                  (item) => item.name === band
                );

                return (
                  <div
                    key={index}
                    className={`resistor-calculator__visual-band resistor-calculator__visual-band--${band}`}
                    style={{
                      backgroundColor: color?.hex,
                    }}
                    title={`${bandLabels[index]}: ${band}`}
                  />
                );
              })}
            </div>
          </div>

          <div className="resistor-calculator__wire" />
        </div>

        <p className="resistor-calculator__preview-caption">
          The resistor preview changes automatically as you select colors.
        </p>
      </div>

      {/* Color Selection */}
      <div className="resistor-calculator__panel">
        <div className="resistor-calculator__section-heading">
          <h3>Select Band Colors</h3>
          <span>{bandCount} bands configured</span>
        </div>

        <div className="resistor-calculator__color-grid">
          {bands.map((band, index) => {
            const availableColors = getAvailableColors(index);
            const label = bandLabels[index];

            return (
              <div
                className="resistor-calculator__color-field"
                key={index}
              >
                <label htmlFor={`resistor-band-${index}`}>
                  <span className="resistor-calculator__band-number">
                    {index + 1}
                  </span>
                  {label}
                </label>

                <div className="resistor-calculator__select-wrapper">
                  <span
                    className={`resistor-calculator__color-dot resistor-calculator__color-dot--${band}`}
                    style={{
                      backgroundColor: resistorColors.find(
                        (color) => color.name === band
                      )?.hex,
                    }}
                  />

                  <select
                    id={`resistor-band-${index}`}
                    value={band}
                    onChange={(event) =>
                      updateBand(
                        index,
                        event.target.value as ResistorColor
                      )
                    }
                  >
                    {availableColors.map((colorName) => {
                      const color = resistorColors.find(
                        (item) => item.name === colorName
                      );

                      return (
                        <option key={colorName} value={colorName}>
                          {color?.label}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Calculation Results */}
      <div className="resistor-calculator__results">
        <div className="resistor-calculator__results-heading">
          <div>
            <Calculator size={19} />
            <h3>Calculation Results</h3>
          </div>
          <span>Calculated automatically</span>
        </div>

        {result.error || !result.data ? (
          <div className="resistor-calculator__error">
            <Info size={18} />
            {result.error}
          </div>
        ) : (
          <>
            <div className="resistor-calculator__primary-result">
              <span>Nominal Resistance</span>
              <strong>{result.data.formattedResistance}</strong>
              <small>{result.data.formula}</small>
            </div>

            <div className="resistor-calculator__result-grid">
              <div className="resistor-calculator__result-card">
                <span>Tolerance</span>
                <strong>±{result.data.tolerance}%</strong>
              </div>

              <div className="resistor-calculator__result-card">
                <span>Minimum Resistance</span>
                <strong>
                  {result.data.minimumResistanceOhms.toLocaleString(
                    "en-IN",
                    { maximumSignificantDigits: 6 }
                  )}{" "}
                  Ω
                </strong>
              </div>

              <div className="resistor-calculator__result-card">
                <span>Maximum Resistance</span>
                <strong>
                  {result.data.maximumResistanceOhms.toLocaleString(
                    "en-IN",
                    { maximumSignificantDigits: 6 }
                  )}{" "}
                  Ω
                </strong>
              </div>

              {result.data.temperatureCoefficient !== null && (
                <div className="resistor-calculator__result-card">
                  <span>Temperature Coefficient</span>
                  <strong>
                    {result.data.temperatureCoefficient} ppm/°C
                  </strong>
                </div>
              )}
            </div>

            <div className="resistor-calculator__success">
              <CheckCircle2 size={17} />
              Resistance calculated successfully.
            </div>
          </>
        )}
      </div>

      {/* Reference */}
      <div className="resistor-calculator__reference">
        <Info size={17} />
        <div>
          <strong>How to read resistor bands</strong>
          <p>
            The first two or three bands represent significant digits.
            The next band is the multiplier, followed by tolerance.
            A sixth band indicates the temperature coefficient.
          </p>
        </div>
      </div>
    </section>
  );
}