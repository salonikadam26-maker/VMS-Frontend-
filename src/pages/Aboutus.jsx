import React from "react";
import "../assets/css/style.css";

const AboutUs = () => {
  return (
    <div className="aboutus-page">
      <main className="aboutus-main">
        <section className="aboutus-content">
          <h1>About Visitor Management System</h1>

          <p>
            Our Visitor Management System is a smart digital solution designed
            to simplify and secure visitor tracking. It replaces manual
            registers with a fast, efficient, and reliable platform, helping
            organizations enhance security and improve visitor experience.
          </p>

          


          <h2>Key Features</h2>

          <ul>
            <li>Add new visitor details</li>
            <li>View all visitor records</li>
            <li>Track check-in and check-out time</li>
            <li>Generate visitor reports</li>
            <li>Simple and user friendly interface</li>
          </ul>
        </section>
      </main>

      <footer className="aboutus-footer">
        <p>© 2026 Visitor Management System</p>
      </footer>
    </div>
  );
};

export default AboutUs;
