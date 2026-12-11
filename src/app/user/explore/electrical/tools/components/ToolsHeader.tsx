
import { Code2 } from "lucide-react";
import "./ToolsHeader.scss";

export default function ToolsHeader() {
  return (
    <section className="cse-tools-header">
      <div className="cse-tools-header__icon">
        <Code2 size={34} strokeWidth={2} />
      </div>

      <div className="cse-tools-header__content">
        <span className="cse-tools-header__eyebrow">
          ELECTRICAL ENGINEERING
        </span>

        <h1>Electrical Tools</h1>

        <p>
          A collection of practical and interactive tools for core
          electrical concepts, tools, electrical systems,
          and mathematical computation.
        </p>
      </div>
    </section>
  );
}
