
"use client";

import { useState } from "react";
import {
  Target,
  BookOpen,
  Grid3X3,
  Ruler,
  ArrowLeftRight,
  Zap,
  ChevronRight,
} from "lucide-react";

import "./FormulaCategories.scss";

const categories = [
  {
    id: "core",
    title: "Core Formulas",
    icon: Target,
    color: "blue",
    description: "Essential engineering formulas",
  },
  {
    id: "theorems",
    title: "Important Theorems",
    icon: BookOpen,
    color: "purple",
    description: "Fundamental laws and theorems",
  },
  {
    id: "tables",
    title: "Tables & Constants",
    icon: Grid3X3,
    color: "cyan",
    description: "Useful engineering reference tables",
  },
  {
    id: "standard",
    title: "Standard Values",
    icon: Ruler,
    color: "green",
    description: "Common physical and engineering values",
  },
  {
    id: "conversion",
    title: "Unit Conversions",
    icon: ArrowLeftRight,
    color: "orange",
    description: "Conversions between measurement units",
  },
  {
    id: "revision",
    title: "Quick Revision",
    icon: Zap,
    color: "pink",
    description: "Important formulas for quick revision",
  },
];

export default function FormulaCategories() {
  const [activeCategory, setActiveCategory] = useState("core");

  return (
    <section className="formula-categories">
      <div className="formula-categories__heading">
        <Grid3X3 size={21} />
        <h2>Formula Categories</h2>
      </div>

      <div className="formula-categories__list">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.id;

          return (
            <button
              type="button"
              key={category.id}
              className={`formula-category formula-category--${category.color} ${
                isActive ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              <div className="formula-category__icon">
                <Icon size={19} strokeWidth={2.1} />
              </div>

              <div className="formula-category__content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <ChevronRight
                size={19}
                className="formula-category__arrow"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
