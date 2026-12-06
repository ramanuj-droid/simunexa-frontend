"use client";

import { useState } from "react";
import UserHeader from "../components/UserHeader";
import UserSidebar from "../components/UserSidebar";

import ToolsHeader from "./components/ToolsHeader";
import QuickAccessTools from "./components/QuickAccessTools";
import ToolCategories from "./components/ToolCategories";
import PopularTools from "./components/PopularTools";

import "./tools.scss";

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <div className="tools-page">
      <UserHeader />

      <div className="tools-page__layout">
        <UserSidebar />

        <main className="tools-page__main">
          <div className="tools-page__content">

            <ToolsHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

            <QuickAccessTools />

            <ToolCategories />

            <PopularTools />

            <footer className="tools-page__footer">
              <p> © 2026 SimuNexa. All rights reserved. </p>
              <span> Engineering tools for smarter learning. </span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}