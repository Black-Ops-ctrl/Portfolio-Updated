import React, { useEffect } from "react";
import "./Skills.css";
import AOS from "aos";
import "aos/dist/aos.css";

import flutterIcon from "/src/assets/images/flutter.png";
import reactIcon from "/src/assets/images/react.png";
import figmaIcon from "/src/assets/images/figma.png";
import devopsIcon from "/src/assets/images/devops.png";

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-overlay">
        <h2 className="skills-title" data-aos="fade-down">Skills</h2>
        <div className="skills-grid">
          <div className="skill-card one" data-aos="fade-up">
            <img src={flutterIcon} alt="Flutter" />
            <h3>Flutter</h3>
            <p>Built cross-platform mobile apps with Flutter, ensuring smooth performance and pixel-perfect UI across Android and iOS.</p>
          </div>

          <div className="skill-card two" data-aos="fade-up" data-aos-delay="100">
            <img src={reactIcon} alt="React" />
            <h3>React</h3>
            <p>Developed responsive, component-based UIs using React, focusing on fast, interactive web experiences.</p>
          </div>

          <div className="skill-card three" data-aos="fade-up" data-aos-delay="200">
            <img src={figmaIcon} alt="Figma" />
            <h3>Figma</h3>
            <p>Designed modern, user-friendly interfaces in Figma, collaborating effectively with teams to bring ideas to life.</p>
          </div>

          <div className="skill-card four" data-aos="fade-up" data-aos-delay="300">
            <img src={devopsIcon} alt="DevOps" />
            <h3>DevOps</h3>
            <p>Implemented CI/CD pipelines and automated workflows to streamline deployment and improve development efficiency.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
