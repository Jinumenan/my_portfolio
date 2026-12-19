
import React from 'react';
import "./work.css";
import { Works } from './Works';

export const Work = () => {
    return (
        <section className="work section" id="portfolio">

            <div className="work__layout container">

                <div className="work__heading">
                    <h2 className="section__title">
                        Portfolio
                    </h2>

                    <span className="section__subtitle">
                        Most Recent Works
                    </span>
                </div>

                <div className="work__main">
                    <Works />
                </div>

            </div>

        </section>
    );
};
