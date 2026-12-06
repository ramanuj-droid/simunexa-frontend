
"use client";

import UserHeader from "../components/UserHeader";
import UserSidebar from "../components/UserSidebar";

import GettingStarted from "./components/GettingStarted";
import DocumentationSections from "./components/DocumentationSections";
import PopularGuides from "./components/PopularGuides";

import "./documentation.scss";

export default function DocumentationPage() {
  return (
    <div className="documentation-page">
      <UserHeader />

      <div className="documentation-page__layout">
        <UserSidebar />

        <main className="documentation-page__main">
          <div className="documentation-page__content">

            {/* Page Heading */}
            <div className="documentation-page__header">
              <div className="documentation-page__header-icon">
                <span>📖</span>
              </div>

              <div>
                <h1>Documentation</h1>
                <p>
                  Complete guides, tutorials, and references
                  to use SimuNexa effectively.
                </p>
              </div>
            </div>

            {/* Main Documentation Sections */}
            <div className="documentation-page__top">
              <div className="documentation-page__getting-started">
                <GettingStarted />
              </div>

              <div className="documentation-page__sections">
                <DocumentationSections />
              </div>
            </div>

            {/* Popular Guides */}
            <div className="documentation-page__popular">
              <PopularGuides />
            </div>

            {/* Footer */}
            <footer className="documentation-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>
                Learn, explore, and build with SimuNexa.
              </span>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
