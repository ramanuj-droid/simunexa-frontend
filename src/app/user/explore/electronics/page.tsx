
import UserHeader from "../../components/UserHeader";
import UserSidebar from "../../components/UserSidebar";

import EceSubjects from "./components/ElectronicsSubjects";
import EceSimulations from "./components/ElectronicsSimulations";
import EceLabs from "./components/ElectronicsLabs";
import EceTools from "./components/ElectronicsTools";
import EceResources from "./components/ElectronicsResources";

import "./electronics.scss";

export default function EcePage() {
  return (
    <div className="ece-page">
      <UserHeader />

      <div className="ece-page__layout">
        <UserSidebar />

        <main className="ece-page__main">
          <div className="ece-page__content">
            <div className="ece-page__hero">
              <div className="ece-page__hero-content">
                <span className="ece-page__eyebrow">
                  ENGINEERING BRANCH
                </span>

                <h1>
                  Electronics & Communication Engineering
                </h1>

                <p>
                  Explore electronics, circuits, communication systems,
                  digital technologies, and signal processing through
                  interactive simulations, virtual laboratories, and
                  engineering tools.
                </p>

                <div className="ece-page__hero-stats">
                  <div>
                    <strong>12+</strong>
                    <span>Core Subjects</span>
                  </div>

                  <div>
                    <strong>4</strong>
                    <span>Simulations</span>
                  </div>

                  <div>
                    <strong>4</strong>
                    <span>Virtual Labs</span>
                  </div>

                  <div>
                    <strong>12+</strong>
                    <span>Engineering Tools</span>
                  </div>
                </div>
              </div>

              <div className="ece-page__hero-visual">
                <div className="ece-page__circuit">
                  <div className="ece-page__circuit-chip">
                    <span>ECE</span>
                    <small>SIMUNEXA</small>
                  </div>

                  <div className="ece-page__circuit-node node-one" />
                  <div className="ece-page__circuit-node node-two" />
                  <div className="ece-page__circuit-node node-three" />
                  <div className="ece-page__circuit-node node-four" />
                </div>
              </div>
            </div>

            <EceSubjects />
            <EceSimulations />
            <EceLabs />
            <EceTools />
            <EceResources />

            <footer className="ece-page__footer">
              <p>© 2026 SimuNexa. All rights reserved.</p>
              <span>Learn. Experiment. Engineer.</span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
