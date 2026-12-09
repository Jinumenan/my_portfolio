import React from 'react';

const Data = () => {
  return (
    <div className="home__data">

      <h1 className="home__title">
        Hi, I'm Jinu.
        <br />
        A Data Analyst &
        <br />
        <span className="home__title-accent">
          IT Graduate.
        </span>
      </h1>

      <p className="home__description">
        I turn data into meaningful insights through analysis,
        visualization, and problem-solving, with a strong
        foundation in Information Technology.
      </p>

      <div className="home__buttons">

        <a href="#contact" className="button button--primary">
          Get In Touch
          <i className="uil uil-arrow-up-right button__icon"></i>
        </a>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="button button--secondary"
        >
          <i className="uil uil-github button__icon"></i>
          View GitHub
        </a>

      </div>

    </div>
  );
};

export default Data;