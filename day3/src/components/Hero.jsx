
import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          Learn New Skills.
          <br />
          Build Your <span>Future.</span>
        </h1>

        <p>
          Explore high-quality online courses and learn from
          industry experts. Start your learning journey today.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Explore Courses</button>
          <button className="secondary-btn">Learn More</button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>10K+</h3>
            <p>Students</p>
          </div>
          <div>
            <h3>100+</h3>
            <p>Courses</p>
          </div>
          <div>
            <h3>50+</h3>
            <p>Instructors</p>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
          alt="Students learning together"
        />
      </div>
    </section>
  );
}

export default Hero;
