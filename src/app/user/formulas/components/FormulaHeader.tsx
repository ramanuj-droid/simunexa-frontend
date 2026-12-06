
import { FunctionSquare } from "lucide-react";
import "./FormulaHeader.scss";

export default function FormulaHeader() {
  return (
    <section className="formula-header">
      <div className="formula-header__icon">
        <FunctionSquare size={34} strokeWidth={2} />
      </div>

      <div className="formula-header__content">
        <h1>Formula Sheet</h1>
        <p>
          A comprehensive collection of important formulas
          for all engineering branches.
        </p>
      </div>
    </section>
  );
}
