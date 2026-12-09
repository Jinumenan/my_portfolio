
import React, { useState } from 'react';
import "./qualification.css";
import { education, experience } from "../qualification/qualificationData";

const Qualification = () => {
    const [toggleState, setToggleState] = useState(1);

    const [educationScrolled, setEducationScrolled] = useState(false);
    const [experienceScrolled, setExperienceScrolled] = useState(false);
    
    const renderTimeline = (items) => (
        <div className="qualification__timeline">
            {items.map((item, index) => (
                <div className="qualification__item" key={index}>

                    {/* Qualification details */}
                    <div className="qualification__details">
                        <h3 className="qualification__title">
                            {item.title}
                        </h3>

                        <span className="qualification__subtitle">
                            {item.subtitle}
                        </span>

                        <div className="qualification__date">
                            <i className="uil uil-calendar-alt"></i>
                            <span>{item.year}</span>
                        </div>
                    </div>

                    {/* Center timeline */}
                    <div className="qualification__marker">
                        <span className="qualification__rounder"></span>
                    </div>

                </div>
            ))}
        </div>
    );

    const handleQualificationScroll = (e, type) => {
    const isScrolled = e.currentTarget.scrollTop > 5;

    if (type === "education") {
        setEducationScrolled(isScrolled);
        } else {
            setExperienceScrolled(isScrolled);
        }
    };

    const activeItems = toggleState === 1 ? education : experience;

    const activeScrolled =
    toggleState === 1 ? educationScrolled : experienceScrolled;

    return (
        <section
            className="qualification section qualification_home__bg"
            id="qualification"
        >

            <div className="qualification__layout container">

                {/* LEFT HEADING */}

                <div className="qualification__heading">
                    <h2 className="section__title">
                        Qualification
                    </h2>

                    <span className="section__subtitle">
                        My Personal Journey
                    </span>
                </div>

                {/* RIGHT CONTENT */}

                <div className="qualification__main">

                    <div className="qualification__tabs">

                        <button
                            className={
                                toggleState === 1
                                    ? "qualification__button qualification__active"
                                    : "qualification__button"
                            }
                            onClick={() => {
                                setToggleState(1);
                                setEducationScrolled(false);
                            }}
                        >
                            <i className="uil uil-graduation-cap"></i>
                            Education
                        </button>

                        <button
                            className={
                                toggleState === 2
                                    ? "qualification__button qualification__active"
                                    : "qualification__button"
                            }
                                onClick={() => {
                                    setToggleState(2);
                                    setExperienceScrolled(false);
                                }}                        >
                            <i className="uil uil-briefcase-alt"></i>
                            Experience
                        </button>

                    </div>

                    <div className="qualification__sections">

                        {/* Scrollable Timeline */}
                        <div
                            className="qualification__scroll-container"
                            key={toggleState}
                            onScroll={(e) =>
                                handleQualificationScroll(
                                    e,
                                    toggleState === 1 ? "education" : "experience"
                                )
                            }
                        >

                            {renderTimeline(activeItems)}

                        </div>

                        {/* Remaining Items Counter */}
                        {activeItems.length > 4 && !activeScrolled && (
                            <div className="qualification__remaining">

                                + {activeItems.length - 4} more{" "}
                                {toggleState === 1 ? "education" : "experience"}

                            </div>
                        )}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Qualification;
