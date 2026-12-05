
import Image from "next/image";
import Link from "next/link";

import HeroImage from "../assets/Hero.png";

import "./Hero.scss";

const Hero = () => {
  const stats = [
    {
      icon: "ri-group-line",
      value: "10K+",
      label: "Learners",
    },
    {
      icon: "ri-flask-line",
      value: "250+",
      label: "Experiments",
    },
    {
      icon: "ri-stack-line",
      value: "15+",
      label: "Subjects",
    },
    {
      icon: "ri-star-line",
      value: "4.8/5",
      label: "User Rating",
    },
  ];

  return (
    <section className="hero">
      <div className="hero__container">
        {/* LEFT CONTENT */}
        <div className="hero__content">
          <span className="hero__badge">
            Virtual Engineering Laboratory
          </span>

          <h1>
            Learn Engineering.
            <span>Experiment Freely.</span>
            Understand Deeper.
          </h1>

          <p className="hero__description">
            Explore engineering concepts through interactive
            simulations, practical experiments, and visual
            learning experiences.
          </p>

          {/* CTA BUTTONS */}
          <div className="hero__actions">
            <Link
              href="/experiments"
              className="hero__button hero__button--primary"
            >
              <i className="ri-play-fill" />
              Explore Simulations
            </Link>

            <Link
              href="/register"
              className="hero__button hero__button--secondary"
            >
              Get Started
              <i className="ri-arrow-right-line" />
            </Link>
          </div>

          {/* STATISTICS */}
          <div className="hero__stats">
            {stats.map((stat) => (
              <div className="hero__stat" key={stat.label}>
                <i className={stat.icon} />

                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero__visual">
          <Image
            src={HeroImage}
            alt="SimuNexa interactive engineering simulation laboratory"
            priority
            className="hero__image"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;