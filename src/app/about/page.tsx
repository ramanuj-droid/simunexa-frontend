import Link from "next/link";
import { Target, Eye, Users, CheckCircle2, Laptop, FlaskConical, Calculator,
  BookOpen, Layers, Cloud, ArrowRight, Code2, Cpu, Zap, Settings,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import "./about.scss";

const features = [
  {
    icon: Laptop,
    title: "Multiple Engineering Branches",
    description: "Explore tools and learning resources across engineering disciplines.",
  },
  {
    icon: FlaskConical,
    title: "Interactive Simulations",
    description: "Experiment with practical engineering concepts in your browser.",
  },
  {
    icon: Calculator,
    title: "Engineering Calculators",
    description: "Solve technical problems with dedicated engineering calculators.",
  },
  {
    icon: BookOpen,
    title: "Formula Sheets & Notes",
    description: "Access important formulas, equations, and revision resources.",
  },
  {
    icon: Layers,
    title: "Projects & Learning Resources",
    description: "Organize projects and strengthen your practical knowledge.",
  },
  {
    icon: Cloud,
    title: "Anywhere, Anytime Access",
    description: "Learn and experiment directly from your browser.",
  },
];

const challenges = [
  "Expensive engineering software and licenses.",
  "Limited access to laboratory and simulation tools.",
  "Complex software installation and setup.",
  "Scattered resources across different platforms.",
];

const branches = [
  { name: "Electronics & Communication", short: "ECE", icon: Cpu },
  { name: "Electrical Engineering", short: "Electrical", icon: Zap },
  { name: "Mechanical Engineering", short: "Mechanical", icon: Settings },
  { name: "Computer Science", short: "CSE", icon: Code2 },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="about-page">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="about-container about-hero__grid">
            <div className="about-hero__content">
              <span className="about-eyebrow">ABOUT SIMUNEXA</span>
              <h1> Making Engineering <span> Learning Accessible.</span> </h1>
              <p>
                SimuNexa is an affordable, browser-based engineering
                simulation and learning platform designed for students,
                educators, and professionals across multiple engineering
                branches.
              </p>

              <div className="about-hero__actions">
                <Link href="/signup" className="about-btn about-btn--primary">
                  Get Started <ArrowRight size={18} />
                </Link>

                <Link href="/tools" className="about-btn about-btn--outline">
                  Explore Tools
                </Link>
              </div>

              <div className="about-benefits">
                <span><Zap size={17} /> No Installation</span>
                <span><Laptop size={17} /> Browser Based</span>
                <span><CheckCircle2 size={17} /> Affordable Learning</span>
              </div>
            </div>

            <div className="about-hero__visual">
              <div className="about-hero__circle" />
              <div className="about-hero__illustration">
                <div className="about-floating-icon about-floating-icon--one">
                  <Cpu size={34} />
                </div>
                <div className="about-floating-icon about-floating-icon--two">
                  <Settings size={34} />
                </div>
                <div className="about-floating-icon about-floating-icon--three">
                  <FlaskConical size={34} />
                </div>
                <div className="about-floating-icon about-floating-icon--four">
                  <Code2 size={34} />
                </div>
                <div className="about-laptop">
                  <div className="about-laptop__screen">
                    <div className="about-laptop__brand">
                      <AtomLogo />
                      <strong>Simu<span>Nexa</span></strong>
                      <small>ENGINEERING MADE ACCESSIBLE</small>
                    </div>

                    <div className="about-laptop__wave">
                      <svg viewBox="0 0 400 60" preserveAspectRatio="none">
                        <path
                          d="M0 30 C30 0 50 60 80 30 S130 0 160 30 S210 60 240 30 S290 0 320 30 S370 60 400 30"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>
                  </div>

                  <div className="about-laptop__base" />
                </div>

                <div className="about-books"><span /><span /><span />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission / Vision / Team */}
        <section className="about-purpose">
          <div className="about-container about-purpose__grid">
            <article className="about-purpose-card about-purpose-card--blue">
              <div className="about-purpose-card__icon">
                <Target size={30} />
              </div>
              <div>
                <h3>Our Mission</h3>
                <p>
                  To make practical engineering learning and simulation
                  accessible, affordable, and effective for everyone.
                </p>
              </div>
            </article>

            <article className="about-purpose-card about-purpose-card--purple">
              <div className="about-purpose-card__icon">
                <Eye size={30} />
              </div>
              <div>
                <h3>Our Vision</h3>
                <p>
                  To become a leading platform for hands-on engineering
                  education and virtual experimentation.
                </p>
              </div>
            </article>

            <article className="about-purpose-card about-purpose-card--green">
              <div className="about-purpose-card__icon">
                <Users size={30} />
              </div>
              <div>
                <h3>Our Team</h3>
                <p>
                  A team focused on building accessible digital tools
                  that simplify complex engineering concepts.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Why SimuNexa */}
        <section className="about-container about-information">
          <div className="about-why">
            <div className="about-section-heading">
              <span />
              <h2>Why Do We Need SimuNexa?</h2>
            </div>

            <p className="about-section-intro">
              Engineering students often face challenges when trying
              to access practical learning and simulation tools.
            </p>

            <ul className="about-challenge-list">
              {challenges.map((challenge) => (
                <li key={challenge}>
                  <CheckCircle2 size={19} />
                  {challenge}
                </li>
              ))}
            </ul>

            <div className="about-why__decoration">
              <div className="about-browser-illustration">
                <div className="about-browser-illustration__top"><i /><i /><i />
                </div>
                <div className="about-browser-illustration__body">
                  <div className="about-browser-illustration__play">
                    <ArrowRight size={25} />
                  </div>
                  <div className="about-browser-illustration__chart">
                    <svg viewBox="0 0 150 45">
                      <path
                        d="M0 25 Q15 0 30 25 T60 25 T90 25 T120 25 T150 25"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="about-what">
            <div className="about-section-heading">
              <span />
              <h2>What is SimuNexa?</h2>
            </div>

            <p>
              SimuNexa is a unified, browser-based platform that brings
              together engineering simulations, technical tools,
              calculators, formula sheets, and learning resources.
            </p>

            <p>
              Instead of depending entirely on expensive software,
              students can access practical engineering resources
              through one platform and build a stronger understanding
              of technical concepts.
            </p>

            <div className="about-branch-list">
              {branches.map((branch) => {
                const Icon = branch.icon;

                return (
                  <div className="about-branch" key={branch.short}>
                    <Icon size={27} />
                    <strong>{branch.short}</strong>
                    <small>{branch.name}</small>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="about-features">
          <div className="about-container">
            <div className="about-centered-heading">
              <span>OUR PLATFORM</span>
              <h2>Everything You Need to Learn and Experiment</h2>
              <p>
                A growing collection of engineering resources,
                designed to make learning more practical.
              </p>
            </div>

            <div className="about-features__grid">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article className="about-feature-card" key={feature.title}>
                    <div className="about-feature-card__icon">
                      <Icon size={29} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="about-cta">
          <div className="about-container about-cta__inner">
            <div>
              <span>START LEARNING TODAY</span>
              <h2>Build Your Engineering Knowledge with SimuNexa.</h2>
              <p>
                Explore engineering tools, experiment with simulations,
                and make your learning more practical.
              </p>
            </div>

            <Link href="/signup" className="about-btn about-btn--white">
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function AtomLogo() {
  return (
    <svg viewBox="0 0 50 50" width="48" height="48" fill="none">
      <ellipse cx="25" cy="25" rx="21" ry="8"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <ellipse cx="25" cy="25" rx="21" ry="8"
        transform="rotate(60 25 25)"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <ellipse cx="25" cy="25" rx="21" ry="8"
        transform="rotate(120 25 25)"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle cx="25" cy="25" r="3.5" fill="currentColor" />
    </svg>
  );
}