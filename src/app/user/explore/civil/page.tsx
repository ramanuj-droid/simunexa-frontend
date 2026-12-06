
import UserHeader from "../../components/UserHeader";
import UserSidebar from "../../components/UserSidebar";

import CivilSubjects from "./components/CivilSubjects";
import CivilSimulations from "./components/CivilSimulations";
import CivilLabs from "./components/CivilLabs";
import CivilTools from "./components/CivilTools";
import CivilResources from "./components/CivilResources";

import "./civil.scss";

export default function CivilPage() {
  return (
    <div className="civil-page">
      <UserHeader />

      <div className="civil-page__layout">
        <UserSidebar />

        <main className="civil-page__main">
          <div className="civil-page__content">
            <CivilSubjects />

            <CivilSimulations />

            <CivilLabs />

            <CivilTools />

            <CivilResources />

            <footer className="civil-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>Learn. Experiment. Engineer.</span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
