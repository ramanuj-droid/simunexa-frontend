
"use client";

import { useState } from "react";
import {
  Binary,
  Calculator,
  Copy,
  RotateCcw,
  Table2,
  Info,
} from "lucide-react";

import {
  generateTruthTable,
  TRUTH_TABLE_PRESETS,
  type TruthTableResult,
} from "../engines/truth-table";

import "./TruthTableGenerator.scss";

export default function TruthTableGenerator() {
  const [expression, setExpression] = useState("(A AND B) OR NOT C");
  const [result, setResult] = useState<TruthTableResult | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const handleGenerate = () => {
    try {
      const generated = generateTruthTable(expression);

      setResult(generated);
      setError("");
      setCopied("");
    } catch (err) {
      setResult(null);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate the truth table."
      );
    }
  };

  const handleReset = () => {
    setExpression("");
    setResult(null);
    setError("");
    setCopied("");
  };

  const handlePreset = (value: string) => {
    setExpression(value);
    setResult(null);
    setError("");
    setCopied("");
  };

  const getTableText = () => {
    if (!result) return "";

    const headers = [...result.variables, "Output"];

    const rows = result.rows.map((row) => [
      ...result.variables.map((variable) =>
        row.inputs[variable] ? "1" : "0"
      ),
      row.output ? "1" : "0",
    ]);

    return [
      headers.join("\t"),
      ...rows.map((row) => row.join("\t")),
    ].join("\n");
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setError("Unable to copy. Check clipboard permissions.");
    }
  };

  return (
    <div className="truth-table-generator">
      <section className="truth-table-generator__card">
        <div className="truth-table-generator__heading">
          <div className="truth-table-generator__heading-icon">
            <Calculator size={20} />
          </div>

          <div>
            <h2>Truth Table Generator</h2>
            <p>
              Generate truth tables from Boolean expressions automatically.
            </p>
          </div>
        </div>

        <div className="truth-table-generator__form">
          <div className="truth-table-generator__field">
            <label htmlFor="truth-expression">
              Boolean Expression
            </label>

            <textarea
              id="truth-expression"
              rows={3}
              value={expression}
              onChange={(event) => {
                setExpression(event.target.value);
                setResult(null);
                setError("");
              }}
              placeholder="Example: (A AND B) OR NOT C"
            />

            <span className="truth-table-generator__hint">
              Use variables A–Z, constants 0/1, parentheses and Boolean
              operators.
            </span>
          </div>

          <div className="truth-table-generator__presets">
            <span>Quick expressions</span>

            <div>
              {TRUTH_TABLE_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset.label}
                  onClick={() => handlePreset(preset.expression)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="truth-table-generator__operator-guide">
            <span>Supported operators</span>
            <div>
              <code>AND / &amp;</code>
              <code>OR / |</code>
              <code>NOT / !</code>
              <code>XOR / ^</code>
              <code>NAND</code>
              <code>NOR</code>
              <code>XNOR</code>
            </div>
          </div>

          <div className="truth-table-generator__actions">
            <button
              type="button"
              className="truth-table-generator__generate-btn"
              onClick={handleGenerate}
            >
              <Table2 size={17} />
              Generate Truth Table
            </button>

            <button
              type="button"
              className="truth-table-generator__reset-btn"
              onClick={handleReset}
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>

          {error && (
            <div className="truth-table-generator__error">
              {error}
            </div>
          )}
        </div>
      </section>

      {result && (
        <>
          <section className="truth-table-generator__summary-card">
            <div className="truth-table-generator__section-heading">
              <div className="truth-table-generator__heading-icon">
                <Binary size={19} />
              </div>

              <div>
                <h2>Generation Summary</h2>
                <p>Overview of the generated Boolean function.</p>
              </div>
            </div>

            <div className="truth-table-generator__expression">
              <span>Expression</span>
              <strong>{result.expression}</strong>
            </div>

            <div className="truth-table-generator__stats">
              <div>
                <span>Variables</span>
                <strong>{result.variables.length}</strong>
              </div>

              <div>
                <span>Total combinations</span>
                <strong>{result.rows.length}</strong>
              </div>

              <div>
                <span>Output 1</span>
                <strong>{result.trueCount}</strong>
              </div>

              <div>
                <span>Output 0</span>
                <strong>{result.falseCount}</strong>
              </div>
            </div>

            <div className="truth-table-generator__variables">
              <span>Detected variables</span>

              <div>
                {result.variables.map((variable) => (
                  <span key={variable}>{variable}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="truth-table-generator__table-card">
            <div className="truth-table-generator__table-heading">
              <div>
                <h2>Truth Table</h2>
                <p>
                  {result.rows.length} input combinations generated.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleCopy(getTableText(), "table")
                }
              >
                <Copy size={15} />
                {copied === "table" ? "Copied" : "Copy table"}
              </button>
            </div>

            <div className="truth-table-generator__table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>

                    {result.variables.map((variable) => (
                      <th key={variable}>{variable}</th>
                    ))}

                    <th className="truth-table-generator__output-header">
                      Output
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {result.rows.map((row, index) => (
                    <tr key={index}>
                      <td className="truth-table-generator__row-number">
                        {index + 1}
                      </td>

                      {result.variables.map((variable) => (
                        <td key={variable}>
                          {row.inputs[variable] ? "1" : "0"}
                        </td>
                      ))}

                      <td>
                        <span
                          className={
                            row.output
                              ? "truth-table-generator__output truth-table-generator__output--true"
                              : "truth-table-generator__output truth-table-generator__output--false"
                          }
                        >
                          {row.output ? "1" : "0"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="truth-table-generator__table-footer">
              <span>
                <i className="truth-table-generator__dot truth-table-generator__dot--true" />
                Output 1 = True
              </span>

              <span>
                <i className="truth-table-generator__dot truth-table-generator__dot--false" />
                Output 0 = False
              </span>
            </div>
          </section>

          <section className="truth-table-generator__terms-card">
            <div className="truth-table-generator__section-heading">
              <div className="truth-table-generator__heading-icon">
                <Info size={19} />
              </div>

              <div>
                <h2>Canonical Terms</h2>
                <p>
                  Minterms and maxterms derived from the output column.
                </p>
              </div>
            </div>

            <div className="truth-table-generator__term">
              <span>Minterms (Σm)</span>
              <strong>
                {result.minterms.length
                  ? `Σm(${result.minterms.join(", ")})`
                  : "None"}
              </strong>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    result.minterms.join(", "),
                    "minterms"
                  )
                }
              >
                <Copy size={14} />
                {copied === "minterms" ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="truth-table-generator__term">
              <span>Maxterms (ΠM)</span>
              <strong>
                {result.maxterms.length
                  ? `ΠM(${result.maxterms.join(", ")})`
                  : "None"}
              </strong>

              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    result.maxterms.join(", "),
                    "maxterms"
                  )
                }
              >
                <Copy size={14} />
                {copied === "maxterms" ? "Copied" : "Copy"}
              </button>
            </div>
          </section>
        </>
      )}

      <section className="truth-table-generator__info">
        <Info size={17} />
        <p>
          <strong>Operator precedence:</strong> NOT is evaluated first,
          followed by AND/NAND, XOR/XNOR, and finally OR/NOR.
          Parentheses can be used to control evaluation order.
          A maximum of 6 distinct variables is supported (64 rows).
        </p>
      </section>
    </div>
  );
}
