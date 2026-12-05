
import Link from "next/link";
import Image from "next/image";

import K1 from "../assets/subjects/k1.jpg";
import K2 from "../assets/subjects/k2.jpg";
import K3 from "../assets/subjects/k3.jpg";
import K4 from "../assets/subjects/k4.jpg";

import "./Subjects.scss";

const subjects = [
  {
    id: "mechanical",
    title: "Mechanical Engineering",
    description: "Mechanics, thermodynamics, fluid mechanics and more.",
    image: K1,
    icon: "ri-settings-3-line",
  },
  {
    id: "electrical",
    title: "Electrical Engineering",
    description: "Circuits, electronics, power systems and more.",
    image: K2,
    icon: "ri-flashlight-line",
  },
  {
    id: "civil",
    title: "Civil Engineering",
    description: "Structures, materials, construction and more.",
    image: K3,
    icon: "ri-building-2-line",
  },
  {
    id: "control",
    title: "Control Systems",
    description: "System modeling, feedback control, and automation.",
    image: K4,
    icon: "ri-focus-3-line",
  },
];

const Subjects = () => {
  return (
    <section className="subjects-section">
      <div className="subjects-section__container">
        <div className="subjects-section__header">
          <h2>Explore Engineering Subjects</h2>
          <p>
            Choose from a wide range of engineering subjects and
            learn through interactive experiments.
          </p>
        </div>

        <div className="subjects-section__grid">
          {subjects.map((subject) => (
            <Link
              href="/subjects"
              className="subject-card"
              key={subject.id}
            >
              <div className="subject-card__image">
                <Image
                  src={subject.image}
                  alt={subject.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
              </div>

              <div className="subject-card__content">
                <div className="subject-card__icon">
                  <i className={subject.icon} />
                </div>

                <div className="subject-card__details">
                  <h3>{subject.title}</h3>
                  <p>{subject.description}</p>
                </div>

                <span className="subject-card__arrow">
                  <i className="ri-arrow-right-line" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subjects;
