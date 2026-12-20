
import React, { useState } from 'react';
import "./about.css";
import me6 from "../../assets/me6.jpeg";
import Info from './Info';
import CV from "../../assets/jiun_new.pdf";

export const About = () => {

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="about section" id="about">

      <div className="about__container container">

        {/* LEFT SIDE */}
        <div className="about__left">

          <div className="about__heading">
            <h2 className="section__title">
              About Me
            </h2>

            <span className="section__subtitle">
              My Introduction
            </span>
          </div>

          <img
            src={me6}
            alt="Jinu"
            className="about__img"
          />

        </div>

        {/* RIGHT SIDE */}
        <div className={`about__data ${isExpanded ? "about__data--expanded" : ""}`}>

          <p className="about__description about__description--intro">
            I'm an Information Technology graduate from SLIIT
            with a strong interest in Data Analytics, data
            visualization, and data-driven problem-solving.
            I enjoy working with datasets, exploring patterns,
            identifying trends, and transforming raw information
            into meaningful insights that support informed
            decision-making.
          </p>

          <p className="about__description about__description--extra">
            During my academic journey, I worked on VoiceUp,
            an AI-enabled civic issue reporting platform.
            Our research was accepted and presented at IEEE
            CICN 2026. This experience strengthened my
            analytical thinking, research, teamwork, and
            problem-solving abilities while exposing me to
            technology-driven solutions.
          </p>

          <p className="about__description about__description--extra">
            I'm continuously developing my technical
            capabilities in Python, SQL, Microsoft Excel, and
            Power BI through practical projects and independent
            learning. My goal is to apply these skills to
            real-world business problems, develop meaningful
            analytical solutions, and grow professionally as
            a Junior Data Analyst.
          </p>

          {/* READ MORE BUTTON - MOBILE */}
          <button
            type="button"
            className="about__read-more"
            onClick={() => setIsExpanded(!isExpanded)}
            aria-expanded={isExpanded}
          >
            {isExpanded ? "Read Less" : "Read More"}

            <i className={
              isExpanded
                ? "uil uil-angle-up"
                : "uil uil-angle-down"
            }></i>
          </button>

          <Info />

          <a
            download
            href={CV}
            className="button button--flex about__button"
          >
            Download CV
            <i className="uil uil-download-alt button__icon"></i>
          </a>

        </div>

      </div>
    </section>
  );
};

export default About;
