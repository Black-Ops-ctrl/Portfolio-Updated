import React, { useEffect } from "react";
import "./Contact.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="contact" className="contact-section">
      <h1 className="contact-title" data-aos="fade-down">Contact</h1>

      <div className="contact-info" data-aos="fade-up">
        <p><strong>Email:</strong> burhannaeem561@gmail.com</p>
        <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/burhannaeem" target="_blank" rel="noopener noreferrer">www.linkedin.com/in/burhannaeem</a></p>
        <p><strong>Phone:</strong> +92-304-4678787</p>
        <p className="footer-note">Designed by Burhan &copy; {new Date().getFullYear()}</p>
      </div>
    </section>
  );
};

export default Contact;
