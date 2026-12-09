import React from 'react';
import "./home.css";
import Data from './Data';

const Home = () => {
  return (
    <section className="home section" id="home">
      <div className="home__container container">

        <div className="home__content">

          {/* LEFT CONTENT */}
          <Data />

          {/* RIGHT PROFILE IMAGE */}
          <div className="home__image-wrapper">
            <div className="home__shape"></div>
            <div className="home__img"></div>
            <div className="home__decoration">
              <span className="decoration__third"></span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Home;