
import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800"
          alt="Students studying"
        />
      </div>

      <div className="about-content">
        <span>ABOUT US</span>

        <h2>Education That Helps You Achieve More</h2>

        <p>
          We believe that learning should be accessible to everyone.
          Our platform provides practical courses designed by
          experienced professionals to help you develop new skills
          and achieve your career goals.
        </p>

        <ul>
          <li>✓ Expert instructors</li>
          <li>✓ Flexible learning schedules</li>
          <li>✓ Practical real-world projects</li>
          <li>✓ Certificates after completion</li>
        </ul>

        <button>Discover More</button>
      </div>
    </section>
  );
}

export default About;
