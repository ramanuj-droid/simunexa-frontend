
import UserHeader from "../../components/UserHeader";
import UserSidebar from "../../components/UserSidebar";

import ElectricalSubjects from "./components/ElectricalSubjects";
import ElectricalSimulations from "./components/ElectricalSimulations";
import ElectricalLabs from "./components/ElectricalLabs";
import ElectricalTools from "./components/ElectricalTools";
import ElectricalResources from "./components/ElectricalResources";

import "./electrical.scss";

export default function ElectricalPage() {
  return (
    <div className="electrical-page">
      <UserHeader />

      <div className="electrical-page__layout">
        <UserSidebar />

        <main className="electrical-page__main">
          <div className="electrical-page__container">

            {/* 1. Core Subjects */}
            <ElectricalSubjects />

            {/* 2. Featured Simulations */}
            <ElectricalSimulations />

            {/* 3. Virtual Laboratories */}
            <ElectricalLabs />

            {/* 4. Engineering Tools */}
            <ElectricalTools />

            {/* 5. Learning Resources */}
            <ElectricalResources />

            <footer className="electrical-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>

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
