
"use client";

import { useState } from "react";
import {
  Filter,
  Layers,
  BookOpen,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

import "./FormulaFilter.scss";

export default function FormulaFilter() {
  const [branch, setBranch] = useState("all");
  const [subject, setSubject] = useState("all");
  const [topic, setTopic] = useState("all");
  const [formulaType, setFormulaType] = useState("all");

  const resetFilters = () => {
    setBranch("all");
    setSubject("all");
    setTopic("all");
    setFormulaType("all");
  };

  return (
    <aside className="formula-filter">
      <div className="formula-filter__header">
        <Filter size={19} />
        <h3>Filter Formulas</h3>
      </div>

      <div className="formula-filter__body">

        <div className="formula-filter__field">
          <label>
            <Layers size={15} />
            Branch
          </label>

          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            <option value="all">All Branches</option>
            <option value="mechanical">Mechanical</option>
            <option value="electrical">Electrical</option>
            <option value="civil">Civil</option>
            <option value="ece">ECE</option>
            <option value="cse">CSE</option>
            <option value="mathematics">General Mathematics</option>
          </select>
        </div>

        <div className="formula-filter__field">
          <label>
            <BookOpen size={15} />
            Subject
          </label>

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="all">All Subjects</option>
            <option value="mathematics">Mathematics</option>
            <option value="physics">Physics</option>
            <option value="thermodynamics">Thermodynamics</option>
            <option value="fluid-mechanics">Fluid Mechanics</option>
            <option value="circuits">Electrical Circuits</option>
            <option value="mechanics">Engineering Mechanics</option>
            <option value="programming">Programming</option>
          </select>
        </div>

        <div className="formula-filter__field">
          <label>
            <SlidersHorizontal size={15} />
            Topic
          </label>

          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="all">All Topics</option>
            <option value="basic">Basic Concepts</option>
            <option value="laws">Laws and Principles</option>
            <option value="equations">Equations</option>
            <option value="theorems">Theorems</option>
            <option value="advanced">Advanced Topics</option>
          </select>
        </div>

        <div className="formula-filter__field">
          <label>
            <Filter size={15} />
            Formula Type
          </label>

          <div className="formula-filter__types">
            {["all", "basic", "advanced"].map((type) => (
              <button
                key={type}
                type="button"
                className={
                  formulaType === type
                    ? "active"
                    : ""
                }
                onClick={() => setFormulaType(type)}
              >
                {type === "all"
                  ? "All"
                  : type === "basic"
                  ? "Basic"
                  : "Advanced"}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="formula-filter__reset"
          onClick={resetFilters}
        >
          <RotateCcw size={15} />
          Reset Filters
        </button>

      </div>
    </aside>
  );
}
