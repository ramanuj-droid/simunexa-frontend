"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Activity, Plus, Trash2, RotateCcw, Calculator, Zap, GitBranch, ArrowDownToLine, } from "lucide-react";

import { calculateKCL, calculateKVL, type CurrentDirection, type KCLResult, type KVLResult,} from "../engines/kirchhoff-law";

import "./KirchhoffLawSolver.scss";

interface CurrentBranchInput {  id: number;  current: string;  direction: CurrentDirection;}

interface VoltageDropInput {
  id: number;
  voltage: string;
}

const initialBranches: CurrentBranchInput[] = [
  { id: 1, current: "5", direction: "entering" },
  { id: 2, current: "2", direction: "leaving" },
];

const initialDrops: VoltageDropInput[] = [
  { id: 1, voltage: "4" },
  { id: 2, voltage: "3" },
];

const formatValue = (value: number) =>
  Number(value.toFixed(6)).toLocaleString("en-IN", {
    maximumFractionDigits: 6,
  });

export default function KirchhoffLawSolver() {
  const [mode, setMode] = useState<"kcl" | "kvl">("kcl");

  // KCL state
  const [branches, setBranches] =
    useState<CurrentBranchInput[]>(initialBranches);

  const [unknownDirection, setUnknownDirection] =
    useState<CurrentDirection>("leaving");

  const [kclResult, setKclResult] =
    useState<KCLResult | null>(null);

  // KVL state
  const [sourceVoltage, setSourceVoltage] = useState("12");

  const [voltageDrops, setVoltageDrops] =
    useState<VoltageDropInput[]>(initialDrops);

  const [kvlResult, setKvlResult] =
    useState<KVLResult | null>(null);

  const [error, setError] = useState("");

  const clearResults = () => {
    setKclResult(null);
    setKvlResult(null);
    setError("");
  };

  const handleModeChange = (nextMode: "kcl" | "kvl") => {
    setMode(nextMode);
    clearResults();
  };

  // ================= KCL HANDLERS =================

  const addBranch = () => {
    if (branches.length >= 10) {
      setError("Maximum 10 known branches are allowed.");
      return;
    }

    const nextId =
      Math.max(0, ...branches.map((branch) => branch.id)) + 1;

    setBranches((previous) => [
      ...previous,
      {
        id: nextId,
        current: "",
        direction: "entering",
      },
    ]);

    clearResults();
  };

  const removeBranch = (id: number) => {
    if (branches.length <= 1) {
      setError("At least one known branch is required.");
      return;
    }

    setBranches((previous) =>
      previous.filter((branch) => branch.id !== id)
    );

    clearResults();
  };

  const updateBranch = (
    id: number,
    field: "current" | "direction",
    value: string
  ) => {
    setBranches((previous) =>
      previous.map((branch) =>
        branch.id === id
          ? {
              ...branch,
              [field]: value,
            }
          : branch
      )
    );

    clearResults();
  };

  const handleKCLCalculate = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    clearResults();

    try {
      const parsedBranches = branches.map((branch, index) => {
        if (branch.current.trim() === "") {
          throw new Error(
            `Enter the current for Branch ${index + 1}.`
          );
        }

        const current = Number(branch.current);

        if (!Number.isFinite(current) || current < 0) {
          throw new Error(
            `Branch ${index + 1} must have a valid non-negative current.`
          );
        }

        return {
          id: branch.id,
          current,
          direction: branch.direction,
        };
      });

      const calculation = calculateKCL({
        branches: parsedBranches,
        unknownDirection,
      });

      setKclResult(calculation);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate the junction current."
      );
    }
  };

  // ================= KVL HANDLERS =================

  const addVoltageDrop = () => {
    if (voltageDrops.length >= 10) {
      setError("Maximum 10 known voltage drops are allowed.");
      return;
    }

    const nextId =
      Math.max(0, ...voltageDrops.map((drop) => drop.id)) + 1;

    setVoltageDrops((previous) => [
      ...previous,
      { id: nextId, voltage: "" },
    ]);

    clearResults();
  };

  const removeVoltageDrop = (id: number) => {
    if (voltageDrops.length <= 1) {
      setError("At least one known voltage drop is required.");
      return;
    }

    setVoltageDrops((previous) =>
      previous.filter((drop) => drop.id !== id)
    );

    clearResults();
  };

  const updateVoltageDrop = (id: number, value: string) => {
    setVoltageDrops((previous) =>
      previous.map((drop) =>
        drop.id === id ? { ...drop, voltage: value } : drop
      )
    );

    clearResults();
  };

  const handleKVLCalculate = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    clearResults();

    try {
      if (sourceVoltage.trim() === "") {
        throw new Error("Enter the source voltage.");
      }

      const parsedSource = Number(sourceVoltage);

      const parsedDrops = voltageDrops.map((drop, index) => {
        if (drop.voltage.trim() === "") {
          throw new Error(
            `Enter the voltage drop for component ${index + 1}.`
          );
        }

        const voltage = Number(drop.voltage);

        if (!Number.isFinite(voltage) || voltage < 0) {
          throw new Error(
            `Component ${index + 1} must have a valid non-negative voltage drop.`
          );
        }

        return voltage;
      });

      const calculation = calculateKVL({
        sourceVoltage: parsedSource,
        knownDrops: parsedDrops,
      });

      setKvlResult(calculation);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to calculate the loop voltage."
      );
    }
  };

  // ================= RESET =================

  const handleReset = () => {
    setMode("kcl");

    setBranches(initialBranches);
    setUnknownDirection("leaving");
    setKclResult(null);

    setSourceVoltage("12");
    setVoltageDrops(initialDrops);
    setKvlResult(null);

    setError("");
  };

  // ================= SVG KCL DIAGRAM =================

  const renderKCLDiagram = () => {
    const centerX = 260;
    const centerY = 155;
    const radius = 112;

    const diagramBranches = [
      ...branches.map((branch) => ({
        id: branch.id,
        label: `I${branches.indexOf(branch) + 1}`,
        value: branch.current
          ? `${branch.current} A`
          : "Enter value",
        direction: branch.direction,
        unknown: false,
      })),
      {
        id: -1,
        label: "Ix",
        value: "Unknown",
        direction: unknownDirection,
        unknown: true,
      },
    ];

    const angleStep =
      (2 * Math.PI) / diagramBranches.length;

    return (
      <svg
        viewBox="0 0 520 310"
        className="kirchhoff__circuit-svg"
        role="img"
        aria-label="Live Kirchhoff current law junction diagram"
      >
        <defs>
          <marker
            id="kcl-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L6 3 L0 6 Z" fill="#3285cf" />
          </marker>
        </defs>

        {diagramBranches.map((branch, index) => {
          const angle =
            -Math.PI / 2 + index * angleStep;

          const outerX =
            centerX + Math.cos(angle) * radius;

          const outerY =
            centerY + Math.sin(angle) * radius;

          const startX =
            branch.direction === "entering"
              ? outerX
              : centerX + Math.cos(angle) * 36;

          const startY =
            branch.direction === "entering"
              ? outerY
              : centerY + Math.sin(angle) * 36;

          const endX =
            branch.direction === "entering"
              ? centerX + Math.cos(angle) * 36
              : outerX;

          const endY =
            branch.direction === "entering"
              ? centerY + Math.sin(angle) * 36
              : outerY;

          const labelX =
            centerX + Math.cos(angle) * 143;

          const labelY =
            centerY + Math.sin(angle) * 143;

          return (
            <g key={branch.id}>
              <line
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke={branch.unknown ? "#e29a37" : "#438bd4"}
                strokeWidth="3"
                strokeLinecap="round"
                markerEnd="url(#kcl-arrow)"
                strokeDasharray={
                  branch.unknown ? "6 4" : undefined
                }
              />

              <circle
                cx={outerX}
                cy={outerY}
                r="4"
                fill={branch.unknown ? "#e29a37" : "#438bd4"}
              />

              <text
                x={labelX}
                y={labelY - 5}
                textAnchor="middle"
                className="kirchhoff__svg-label"
                fill={branch.unknown ? "#c17b1d" : "#347fc2"}
              >
                {branch.label}
              </text>

              <text
                x={labelX}
                y={labelY + 11}
                textAnchor="middle"
                className="kirchhoff__svg-value"
              >
                {branch.value}
              </text>
            </g>
          );
        })}

        <circle
          cx={centerX}
          cy={centerY}
          r="22"
          fill="#eaf3ff"
          stroke="#438bd4"
          strokeWidth="2"
        />

        <circle
          cx={centerX}
          cy={centerY}
          r="5"
          fill="#287bc8"
        />

        <text
          x={centerX}
          y={centerY + 39}
          textAnchor="middle"
          className="kirchhoff__svg-center-label"
        >
          Junction
        </text>
      </svg>
    );
  };

  // ================= SVG KVL DIAGRAM =================

  const renderKVLDiagram = () => {
    const width = 520;
    const height = 310;

    const sourceX = 80;
    const topY = 65;
    const bottomY = 245;

    const source = Number(sourceVoltage);
    const validSource =
      sourceVoltage.trim() !== "" &&
      Number.isFinite(source) &&
      source > 0;

    const count = voltageDrops.length + 1;
    const availableWidth = 320;
    const resistorSpacing = availableWidth / count;

    const resistorPositions = Array.from(
      { length: count },
      (_, index) => 145 + (index + 0.5) * resistorSpacing
    );

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="kirchhoff__circuit-svg"
        role="img"
        aria-label="Live Kirchhoff voltage law closed loop diagram"
      >
        <defs>
          <marker
            id="kvl-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L6 3 L0 6 Z" fill="#3285cf" />
          </marker>
        </defs>

        {/* Top and bottom wires */}
        <path
          d={`M${sourceX} ${topY} H440 V${bottomY} H${sourceX}`}
          fill="none"
          stroke="#438bd4"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left vertical wire */}
        <path
          d={`M${sourceX} ${topY} V112 M${sourceX} 198 V${bottomY}`}
          fill="none"
          stroke="#438bd4"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Voltage source */}
        <line
          x1="58"
          y1="130"
          x2="102"
          y2="130"
          stroke="#287bc8"
          strokeWidth="3"
        />

        <line
          x1="66"
          y1="180"
          x2="94"
          y2="180"
          stroke="#287bc8"
          strokeWidth="3"
        />

        <text
          x="80"
          y="118"
          textAnchor="middle"
          className="kirchhoff__svg-value"
        >
          +
        </text>

        <text
          x="80"
          y="197"
          textAnchor="middle"
          className="kirchhoff__svg-value"
        >
          −
        </text>

        <text
          x="80"
          y="222"
          textAnchor="middle"
          className="kirchhoff__svg-label"
        >
          {validSource ? `${formatValue(source)} V` : "Source"}
        </text>

        {/* Resistor components */}
        {resistorPositions.map((position, index) => {
          const isUnknown = index === voltageDrops.length;

          const voltage = isUnknown
            ? "Unknown"
            : voltageDrops[index].voltage
              ? `${voltageDrops[index].voltage} V`
              : "Enter value";

          const x = position;

          return (
            <g key={index}>
              <path
                d={`M${x - 26} ${topY} H${x - 18} L${x - 11} 53 L${x - 2} 77 L${x + 7} 53 L${x + 16} 77 L${x + 24} ${topY} H${x + 30}`}
                fill="none"
                stroke={isUnknown ? "#e29a37" : "#438bd4"}
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={isUnknown ? "5 3" : undefined}
              />

              <text
                x={x}
                y="35"
                textAnchor="middle"
                className="kirchhoff__svg-label"
                fill={isUnknown ? "#c17b1d" : "#347fc2"}
              >
                {isUnknown ? "Vx" : `V${index + 1}`}
              </text>

              <text
                x={x}
                y="96"
                textAnchor="middle"
                className="kirchhoff__svg-value"
              >
                {voltage}
              </text>
            </g>
          );
        })}

        {/* Current direction */}
        <line
          x1="320"
          y1={bottomY}
          x2="240"
          y2={bottomY}
          stroke="#3285cf"
          strokeWidth="2.5"
          markerEnd="url(#kvl-arrow)"
        />

        <text
          x="280"
          y="275"
          textAnchor="middle"
          className="kirchhoff__svg-value"
        >
          Loop current
        </text>

        <text
          x="260"
          y="300"
          textAnchor="middle"
          className="kirchhoff__svg-center-label"
        >
          Closed electrical loop
        </text>
      </svg>
    );
  };

  return (
    <div className="kirchhoff">
      <div className="kirchhoff__intro">
        <div className="kirchhoff__intro-icon">
          <Activity size={23} />
        </div>

        <div>
          <h2>Kirchhoff&apos;s Law Solver</h2>
          <p>
            Analyze electrical junctions and closed loops using
            Kirchhoff&apos;s Current Law and Voltage Law.
          </p>
        </div>
      </div>

      {/* MODE SELECTOR */}
      <div className="kirchhoff__mode-selector">
        <button
          type="button"
          className={
            mode === "kcl"
              ? "kirchhoff__mode-button kirchhoff__mode-button--active"
              : "kirchhoff__mode-button"
          }
          onClick={() => handleModeChange("kcl")}
        >
          <GitBranch size={19} />

          <span>
            <strong>KCL</strong>
            <small>Current Law · Junction Analysis</small>
          </span>
        </button>

        <button
          type="button"
          className={
            mode === "kvl"
              ? "kirchhoff__mode-button kirchhoff__mode-button--active"
              : "kirchhoff__mode-button"
          }
          onClick={() => handleModeChange("kvl")}
        >
          <Zap size={19} />

          <span>
            <strong>KVL</strong>
            <small>Voltage Law · Loop Analysis</small>
          </span>
        </button>
      </div>

      {/* INPUT AND RESULTS */}
      <div className="kirchhoff__layout">
        {mode === "kcl" ? (
          <form
            className="kirchhoff__panel"
            onSubmit={handleKCLCalculate}
          >
            <div className="kirchhoff__panel-heading">
              <div>
                <h3>Junction Configuration</h3>
                <p>Enter the known branch currents.</p>
              </div>

              <GitBranch size={20} />
            </div>

            <div className="kirchhoff__section-label">
              Known Branch Currents
            </div>

            <div className="kirchhoff__rows">
              {branches.map((branch, index) => (
                <div className="kirchhoff__row" key={branch.id}>
                  <span className="kirchhoff__row-number">
                    I{index + 1}
                  </span>

                  <div className="kirchhoff__row-input">
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={branch.current}
                      onChange={(event) =>
                        updateBranch(
                          branch.id,
                          "current",
                          event.target.value
                        )
                      }
                      placeholder="Current"
                      aria-label={`Branch ${index + 1} current`}
                    />

                    <span>A</span>
                  </div>

                  <select
                    value={branch.direction}
                    onChange={(event) =>
                      updateBranch(
                        branch.id,
                        "direction",
                        event.target.value
                      )
                    }
                    aria-label={`Branch ${index + 1} direction`}
                  >
                    <option value="entering">Entering</option>
                    <option value="leaving">Leaving</option>
                  </select>

                  <button
                    type="button"
                    className="kirchhoff__remove"
                    onClick={() => removeBranch(branch.id)}
                    disabled={branches.length <= 1}
                    aria-label={`Remove branch ${index + 1}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="kirchhoff__add"
              onClick={addBranch}
              disabled={branches.length >= 10}
            >
              <Plus size={16} />
              Add Branch
            </button>

            <div className="kirchhoff__unknown">
              <label htmlFor="unknown-current-direction">
                Unknown current direction
              </label>

              <select
                id="unknown-current-direction"
                value={unknownDirection}
                onChange={(event) => {
                  setUnknownDirection(
                    event.target.value as CurrentDirection
                  );
                  clearResults();
                }}
              >
                <option value="entering">Entering junction</option>
                <option value="leaving">Leaving junction</option>
              </select>
            </div>

            {error && (
              <div className="kirchhoff__error" role="alert">
                {error}
              </div>
            )}

            <div className="kirchhoff__actions">
              <button
                type="submit"
                className="kirchhoff__calculate"
              >
                <Calculator size={17} />
                Calculate Unknown Current
              </button>

              <button
                type="button"
                className="kirchhoff__reset"
                onClick={handleReset}
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </form>
        ) : (
          <form
            className="kirchhoff__panel"
            onSubmit={handleKVLCalculate}
          >
            <div className="kirchhoff__panel-heading">
              <div>
                <h3>Closed Loop Configuration</h3>
                <p>Enter the source voltage and known drops.</p>
              </div>

              <Zap size={20} />
            </div>

            <div className="kirchhoff__field">
              <label htmlFor="kvl-source-voltage">
                Source Voltage
                <span>Volts (V)</span>
              </label>

              <div className="kirchhoff__input-wrap">
                <Zap size={16} />

                <input
                  id="kvl-source-voltage"
                  type="number"
                  min="0"
                  step="any"
                  value={sourceVoltage}
                  onChange={(event) => {
                    setSourceVoltage(event.target.value);
                    clearResults();
                  }}
                  placeholder="Enter source voltage"
                />

                <span>V</span>
              </div>
            </div>

            <div className="kirchhoff__section-label">
              Known Voltage Drops
            </div>

            <div className="kirchhoff__rows kirchhoff__rows--voltage">
              {voltageDrops.map((drop, index) => (
                <div className="kirchhoff__row" key={drop.id}>
                  <span className="kirchhoff__row-number">
                    V{index + 1}
                  </span>

                  <div className="kirchhoff__row-input">
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={drop.voltage}
                      onChange={(event) =>
                        updateVoltageDrop(
                          drop.id,
                          event.target.value
                        )
                      }
                      placeholder="Voltage drop"
                      aria-label={`Voltage drop ${index + 1}`}
                    />

                    <span>V</span>
                  </div>

                  <button
                    type="button"
                    className="kirchhoff__remove"
                    onClick={() => removeVoltageDrop(drop.id)}
                    disabled={voltageDrops.length <= 1}
                    aria-label={`Remove voltage drop ${index + 1}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="kirchhoff__add"
              onClick={addVoltageDrop}
              disabled={voltageDrops.length >= 10}
            >
              <Plus size={16} />
              Add Voltage Drop
            </button>

            {error && (
              <div className="kirchhoff__error" role="alert">
                {error}
              </div>
            )}

            <div className="kirchhoff__actions">
              <button
                type="submit"
                className="kirchhoff__calculate"
              >
                <Calculator size={17} />
                Calculate Unknown Voltage
              </button>

              <button
                type="button"
                className="kirchhoff__reset"
                onClick={handleReset}
              >
                <RotateCcw size={16} />
                Reset
              </button>
            </div>
          </form>
        )}

        {/* RESULTS */}
        <section className="kirchhoff__panel kirchhoff__results">
          <div className="kirchhoff__panel-heading">
            <div>
              <h3>Calculation Results</h3>
              <p>
                {mode === "kcl"
                  ? "Junction current analysis."
                  : "Closed loop voltage analysis."}
              </p>
            </div>

            <Activity size={20} />
          </div>

          {mode === "kcl" && kclResult ? (
            <>
              <div className="kirchhoff__result-highlight">
                <span>Unknown Branch Current</span>

                <strong>
                  {formatValue(kclResult.unknownCurrent)} A
                </strong>

                <small>
                  {kclResult.unknownDirection === "entering"
                    ? "Entering junction"
                    : "Leaving junction"}
                </small>
              </div>

              <div className="kirchhoff__result-grid">
                <div>
                  <span>Total Entering Current</span>
                  <strong>
                    {formatValue(kclResult.totalEntering)} A
                  </strong>
                </div>

                <div>
                  <span>Total Leaving Current</span>
                  <strong>
                    {formatValue(kclResult.totalLeaving)} A
                  </strong>
                </div>
              </div>

              <div className="kirchhoff__balance">
                <ArrowDownToLine size={18} />

                <div>
                  <strong>Current balance satisfied</strong>
                  <p>
                    Total entering current equals total leaving
                    current after including the unknown branch.
                  </p>
                </div>
              </div>

              <div className="kirchhoff__formula">
                <span>Law applied</span>
                <strong>{kclResult.formula}</strong>
                <p>
                  Algebraic current sum at a junction equals zero.
                </p>
              </div>
            </>
          ) : mode === "kvl" && kvlResult ? (
            <>
              <div className="kirchhoff__result-highlight">
                <span>Unknown Voltage Drop</span>

                <strong>
                  {formatValue(kvlResult.unknownVoltageDrop)} V
                </strong>

                <small>Across the unknown component</small>
              </div>

              <div className="kirchhoff__result-grid">
                <div>
                  <span>Source Voltage</span>
                  <strong>
                    {formatValue(kvlResult.sourceVoltage)} V
                  </strong>
                </div>

                <div>
                  <span>Known Voltage Drops</span>
                  <strong>
                    {formatValue(kvlResult.knownVoltageDrop)} V
                  </strong>
                </div>
              </div>

              <div className="kirchhoff__balance">
                <Zap size={18} />

                <div>
                  <strong>Voltage balance satisfied</strong>
                  <p>
                    Total voltage rise equals total voltage drop
                    around the closed loop.
                  </p>
                </div>
              </div>

              <div className="kirchhoff__formula">
                <span>Law applied</span>
                <strong>{kvlResult.formula}</strong>
                <p>
                  Algebraic sum of voltages around a closed loop
                  equals zero.
                </p>
              </div>
            </>
          ) : (
            <div className="kirchhoff__empty">
              <div className="kirchhoff__empty-icon">
                <Activity size={27} />
              </div>

              <h4>Waiting for calculation</h4>

              <p>
                Enter your circuit values and calculate to see
                the results here.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* LIVE CIRCUIT DRAWING */}
      <section className="kirchhoff__diagram-panel">
        <div className="kirchhoff__panel-heading">
          <div>
            <h3>Live Circuit Diagram</h3>
            <p>
              This diagram updates automatically when you change
              circuit inputs.
            </p>
          </div>

          <Activity size={20} />
        </div>

        <div className="kirchhoff__diagram">
          {mode === "kcl"
            ? renderKCLDiagram()
            : renderKVLDiagram()}
        </div>

        <div className="kirchhoff__diagram-legend">
          <span>
            <i className="kirchhoff__legend-wire" />
            Circuit connection
          </span>

          <span>
            <i className="kirchhoff__legend-unknown" />
            Unknown value
          </span>

          <span>
            <i className="kirchhoff__legend-arrow" />
            Current direction
          </span>
        </div>
      </section>

      {/* REFERENCE */}
      <section className="kirchhoff__reference">
        <h3>Kirchhoff&apos;s Laws Reference</h3>

        <div className="kirchhoff__reference-grid">
          <div>
            <strong>Current Law (KCL)</strong>
            <span>Σ I entering = Σ I leaving</span>
          </div>

          <div>
            <strong>Voltage Law (KVL)</strong>
            <span>Σ V rises = Σ V drops</span>
          </div>
        </div>

        <p>
          Assumption: DC lumped circuits. KCL uses the selected
          current directions, while KVL assumes one source voltage
          rise and a series loop of voltage drops.
        </p>
      </section>
    </div>
  );
}