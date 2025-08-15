import React, { useEffect } from "react";
import "./About.css";
import AOS from "aos";
import "aos/dist/aos.css";

import flutterLogo from "../../assets/images/flutter.png";
import reactLogo from "../../assets/images/react.png";
import figmaLogo from "../../assets/images/figma.png";
import devopsLogo from "../../assets/images/devops.png";


const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="about" className="about-section">
      <h2 data-aos="zoom-in">About Me</h2>

      <p data-aos="fade-up" data-aos-delay="100">
        Mobile Application Developer with proven expertise specializing in Flutter and Dart. Successfully enhanced app performance through effective state management and integrated Firebase for real-time data synchronization. Strong problem-solving abilities and excellent communication skills fostered collaboration in Agile environments, delivering high-quality applications with seamless user experiences.
      </p>

      <p data-aos="fade-up" data-aos-delay="300">
        In addition to Flutter, I have strong front-end development experience using React.js. I specialize in building clean, responsive, and interactive user interfaces using modern React features such as functional components, hooks, and component-based architecture. With a focus on usability and design consistency, I create intuitive layouts and smooth user flows that enhance the overall experience. My attention to detail and understanding of front-end principles ensure visually appealing and user-friendly web applications.
      </p>

      <p data-aos="fade-up" data-aos-delay="300">
        I also leverage Figma to translate concepts into pixel-perfect designs and interactive prototypes, ensuring alignment between designers and developers throughout the development lifecycle. From wireframes to design systems, I use Figma to streamline UI/UX collaboration and maintain visual consistency. Additionally, my knowledge of DevOps practices helps me automate deployments, monitor app performance, and maintain CI/CD pipelines, ensuring fast, reliable, and scalable software delivery.      
      </p>

      <div className="tech-images" data-aos="fade-left" data-aos-delay="300">
        <img src={flutterLogo} alt="Flutter" />
        <img src={reactLogo} alt="React" />
        <img src={figmaLogo} alt="figma" />
        <img src={devopsLogo} alt="devops" />
      </div>
    </section>
  );
};

export default About;
