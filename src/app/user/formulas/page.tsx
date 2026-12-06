
"use client";

import UserHeader from "../components/UserHeader";
import UserSidebar from "../components/UserSidebar";

import FormulaHeader from "./components/FormulaHeader";
import FormulaBranchSection from "./components/FormulaBranchSection";
import FormulaFilter from "./components/FormulaFilter";
import FormulaCategories from "./components/FormulaCategories";
import ExploreMore from "./components/ExploreMore";

import "./formulas.scss";

export default function FormulaSheetPage() {
  return (
    <div className="formula-page">
      <UserHeader />

      <div className="formula-page__layout">
        <UserSidebar />

        <main className="formula-page__main">
          <div className="formula-page__content">

            <FormulaHeader />

            <div className="formula-page__dashboard">
              <div className="formula-page__left">
                <FormulaBranchSection />

                <FormulaCategories />

                <ExploreMore />
              </div>

              <aside className="formula-page__right">
                <FormulaFilter />
              </aside>
            </div>

            <footer className="formula-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>
                Engineering knowledge, organized for smarter learning.
              </span>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
