
import Link from "next/link";

import UserHeader from "./components/UserHeader";
import UserSidebar from "./components/UserSidebar";

import "./user.scss";

const workActions = [
  {
    number: "01",
    icon: "▶",
    title: "New Simulation",
    description: "Build and run an interactive engineering model.",
    href: "/user/simulations",
    className: "simulation",
  },
  {
    number: "02",
    icon: "⚗",
    title: "Virtual Laboratory",
    description: "Perform guided practical experiments.",
    href: "/user/laboratory",
    className: "laboratory",
  },
  {
    number: "03",
    icon: "▱",
    title: "Explore Engineering",
    description: "Browse branches, subjects and learning content.",
    href: "/user/explore",
    className: "explore",
  },
  {
    number: "04",
    icon: "▱",
    title: "Open Project",
    description: "Continue your saved work and models.",
    href: "/user/projects",
    className: "project",
  },
];

const recentProjects = [
  {
    title: "Newton's Laws Simulation",
    category: "Mechanical Engineering",
    topic: "Dynamics",
    progress: 60,
    symbol: "↗",
  },
  {
    title: "DC Circuit Analysis",
    category: "Electrical Engineering",
    topic: "Circuit Theory",
    progress: 40,
    symbol: "⌁",
  },
  {
    title: "Beam Deflection Experiment",
    category: "Civil Engineering",
    topic: "Strength of Materials",
    progress: 25,
    symbol: "⌗",
  },
];

const quickTools = [
  {
    icon: "∿",
    title: "Graph Plotter",
    href: "/user/tools/graph-plotter",
  },
  {
    icon: "▦",
    title: "Calculator",
    href: "/user/tools/calculator",
  },
  {
    icon: "⇄",
    title: "Unit Converter",
    href: "/user/tools/unit-converter",
  },
  {
    icon: "▥",
    title: "Data Analysis",
    href: "/user/tools/data-analysis",
  },
  {
    icon: "ƒ",
    title: "Formula Editor",
    href: "/user/tools/formula-editor",
  },
  {
    icon: "▤",
    title: "Report Generator",
    href: "/user/tools/report-generator",
  },
];

const UserPage = () => {
  return (
    <div className="user-workbench">
      {/* APPLICATION HEADER */}
      <UserHeader />

      {/* SIDEBAR + MAIN WORKSPACE */}
      <div className="user-workbench__layout">
        <UserSidebar />

        <main className="user-workbench__main">
          {/* HERO */}
          <section className="workbench-hero">
            <div className="workbench-hero__content">
              <span className="workbench-hero__eyebrow">
                <span className="workbench-hero__eyebrow-icon">✳</span>
                SIMUNEXA WORKBENCH
              </span>

              <h1>
                Your Engineering
                <br />
                Simulation Environment
              </h1>

              <p>Learn. Simulate. Experiment. Analyze.</p>
            </div>

            <div className="workbench-hero__visual">
              <div className="workbench-hero__orbit workbench-hero__orbit--one" />
              <div className="workbench-hero__orbit workbench-hero__orbit--two" />

              <span className="workbench-hero__visual-symbol">⚙</span>

              <span className="workbench-hero__visual-label">
                ENGINEERING / 01
              </span>
            </div>
          </section>

          {/* WORK ACTIONS */}
          <section className="workbench-section workbench-actions">
            <div className="workbench-section__heading">
              <div>
                <h2>What would you like to work on today?</h2>
                <p>Choose a workspace to get started.</p>
              </div>
            </div>

            <div className="workbench-actions__grid">
              {workActions.map((action) => (
                <Link
                  href={action.href}
                  className={`work-action work-action--${action.className}`}
                  key={action.title}
                >
                  <div className="work-action__icon">
                    {action.icon}
                  </div>

                  <div className="work-action__content">
                    <span className="work-action__number">
                      {action.number}
                    </span>

                    <h3>{action.title}</h3>
                    <p>{action.description}</p>
                  </div>

                  <span className="work-action__arrow">↗</span>
                </Link>
              ))}
            </div>
          </section>

          {/* WORKSPACE CONTENT */}
          <div className="workbench-dashboard-grid">
            {/* CONTINUE WORKING */}
            <section className="workbench-panel workbench-recent">
              <div className="workbench-panel__heading">
                <div>
                  <span className="workbench-panel__heading-icon">▣</span>
                  <h2>Continue Working</h2>
                </div>

                <Link href="/user/projects">View All ↗</Link>
              </div>

              <div className="workbench-recent__list">
                {recentProjects.map((project, index) => (
                  <Link
                    href={`/user/projects/${index + 1}`}
                    className="recent-project"
                    key={project.title}
                  >
                    <div className="recent-project__thumbnail">
                      <span>{project.symbol}</span>
                    </div>

                    <div className="recent-project__content">
                      <h3>{project.title}</h3>

                      <p>
                        {project.category}
                        <span>·</span>
                        {project.topic}
                      </p>

                      <div className="recent-project__progress">
                        <div>
                          <span
                            style={{
                              width: `${project.progress}%`,
                            }}
                          />
                        </div>

                        <small>{project.progress}%</small>
                      </div>
                    </div>

                    <span className="recent-project__open">▶</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* QUICK TOOLS */}
            <section className="workbench-panel workbench-tools">
              <div className="workbench-panel__heading">
                <div>
                  <span className="workbench-panel__heading-icon">⌘</span>
                  <h2>Quick Access Tools</h2>
                </div>

                <Link href="/user/tools">View All ↗</Link>
              </div>

              <div className="workbench-tools__grid">
                {quickTools.map((tool) => (
                  <Link
                    href={tool.href}
                    className="quick-tool"
                    key={tool.title}
                  >
                    <span className="quick-tool__icon">
                      {tool.icon}
                    </span>

                    <span>{tool.title}</span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* FOOTER */}
          <footer className="workbench-footer">
            <span>SimuNexa Workbench</span>
            <span>
              Engineering learning, experimentation and discovery.
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default UserPage;
