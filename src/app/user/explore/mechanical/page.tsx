
import UserHeader from "../../components/UserHeader";
import UserSidebar from "../../components/UserSidebar";

import MechanicalSubjects from "./components/MechanicalSubjects";
import MechanicalSimulations from "./components/MechanicalSimulations";
import MechanicalLabs from "./components/MechanicalLabs";
import MechanicalTools from "./components/MechanicalTools";
import MechanicalResources from "./components/MechanicalResources";

import "./mechanical.scss";

export default function MechanicalPage() {
  return (
    <div className="mechanical-page">
      <UserHeader />

      <div className="mechanical-page__layout">
        <UserSidebar />

        <main className="mechanical-page__main">
          <div className="mechanical-page__container">

            {/* 1. Core Subjects */}
            <MechanicalSubjects />

            {/* 2. Featured Simulations */}
            <MechanicalSimulations />

            {/* 3. Virtual Laboratories */}
            <MechanicalLabs />

            {/* 4. Engineering Tools */}
            <MechanicalTools />

            {/* 5. Learning Resources */}
            <MechanicalResources />

            <footer className="mechanical-page__footer">
              <p>
                © 2026 SimuNexa. All rights reserved.
              </p>

              <span>
                Engineering Learning & Simulation Platform
              </span>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}
