
import UserHeader from "../components/UserHeader";
import UserSidebar from "../components/UserSidebar";

import ExploreHero from "./components/ExploreHero";
import EngineeringBranches from "./components/EngineeringBranches";
import ExploreCategories from "./components/ExploreCategories";
import FeaturedSimulations from "./components/FeaturedSimulations";
import PopularSubjects from "./components/PopularSubjects";

import "./explore.scss";

export default function ExplorePage() {
  return (
    <div className="explore-page">
      <UserHeader />

      <div className="explore-page__layout">
        <UserSidebar />

        <main className="explore-page__main">
          <div className="explore-page__container">
            <ExploreHero />

            <EngineeringBranches />

            <ExploreCategories />

            <FeaturedSimulations />

            <PopularSubjects />

            <footer className="explore-page__footer">
              <p>
                © 2026 SimuNexa. All rights reserved.
              </p>

              <div>
                <span>Engineering Learning Platform</span>
                <span className="explore-page__footer-dot" />
                <span>Learn. Experiment. Understand.</span>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
