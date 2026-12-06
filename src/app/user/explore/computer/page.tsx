
import UserHeader from "../../components/UserHeader";
import UserSidebar from "../../components/UserSidebar";

import ComputerSubjects from "./components/ComputerSubjects";
import ComputerSimulations from "./components/ComputerSimulations";
import ComputerLabs from "./components/ComputerLabs";
import ComputerTools from "./components/ComputerTools";
import ComputerResources from "./components/ComputerResources";

import "./computer.scss";

export default function ComputerPage() {
  return (
    <div className="computer-page">
      <UserHeader />

      <div className="computer-page__layout">
        <UserSidebar />

        <main className="computer-page__main">
          <div className="computer-page__content">
            {/* 1. Core Subjects */}
            <ComputerSubjects />

            {/* 2. Featured Simulations */}
            <ComputerSimulations />

            {/* 3. Virtual Laboratories */}
            <ComputerLabs />

            {/* 4. Engineering Tools */}
            <ComputerTools />

            {/* 5. Learning Resources */}
            <ComputerResources />

            <footer className="computer-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>Learn. Experiment. Engineer.</span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
