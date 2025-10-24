import React from "react";

export default function Hero() {
  return (
    <div className="hero">
      <img src="/assets/images/profile.jpg" alt="Frances" className="hero-avatar reactive-hover" />
      <div className="hero-text">
        <h1>Hello, I'm Frances!</h1>
        <p className="role"><strong>Instructor</strong></p>
        <p>
          I am currently studying at <strong>Cebu Institute of Technology University</strong>, passionate about web technologies and design.
          My journey focuses on blending creativity with functionality to create meaningful digital experiences.
        </p>
      </div>
    </div>
  );
}