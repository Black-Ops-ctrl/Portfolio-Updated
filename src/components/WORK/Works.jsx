import React, { useEffect } from "react";
import "./Works.css";
import AOS from "aos";
import "aos/dist/aos.css";

import IgniteIcon from "/src/assets/images/ignite.png";
import ClotIcon from "/src/assets/images/clot.png";
import TeoriIcon from "/src/assets/images/Teori.png";

const Works = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="works" className="works-section">
      <h2 className="works-title" data-aos="fade-down">
        Projects
      </h2>

      <div className="works-grid">
        <div className="work-card one" data-aos="fade-right">
          <div className="card-image">
            <img src={IgniteIcon} alt="Ignite Logo" />
          </div>
          <div className="card-content">
            <p>
              Developed Ignite Fuels, a feature-rich Flutter app inspired by a UAE-based concept, enabling users to request fuel and car services directly at their location. Designed the complete UI/UX in Figma with a clean, accessible interface, and integrated Firebase for real-time data management, secure authentication, and service tracking. Leveraged Google Maps API for precise delivery tracking and used GetX for efficient state management and scalable architecture.
            </p>
          </div>
        </div>

        <div className="work-card two" data-aos="zoom-in-up" data-aos-delay="100">
          <div className="card-image">
            <img src={ClotIcon} alt="Clot Logo" />
          </div>
          <div className="card-content">
            <p>
              Developed a modern online shopping app Clot for men and women using Flutter (Dart), offering smooth navigation, product browsing, and cart management. Implemented GetX for efficient state management, ensuring responsive UI updates and optimized app performance. Integrated Firebase for secure authentication and real-time data syncing, providing a seamless and reliable shopping experience.
            </p>
          </div>
        </div>

        <div className="work-card three" data-aos="fade-left" data-aos-delay="200">
          <div className="card-image">
            <img src={TeoriIcon} alt="Teori Logo" />
          </div>
          <div className="card-content">
            <p>
              Developed Teori Undervisning, a car and bike renting app for iOS (iPhone & iPad), supporting both vertical and horizontal orientations. Utilized GetX for state management to maintain smooth performance and responsive UI across all screen sizes. Integrated in-app purchases, enabling users to unlock discount features and additional services within the app.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Works;
