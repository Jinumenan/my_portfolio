import React from 'react';
import "./skills.css";
import Data_Analysis from './Data_Analysis';
import WebDevelopment from './WebDevelopment';

const Skills = () => {
  return (
    <section className="skills section" id="skills">

      <div className="skills__container container">

        {/* LEFT SIDE: SECTION HEADING */}
        <div className="skills__heading">
          <h2 className="section__title">
            Technical Skills
          </h2>

          <span className="section__subtitle">
            My Technical Level
          </span>
        </div>

        {/* MIDDLE: DATA ANALYSIS */}
        <Data_Analysis />

        {/* RIGHT SIDE: WEB DEVELOPMENT */}
        <WebDevelopment />

      </div>

    </section>
  );
};

export default Skills;