import React from 'react'

const Info = () => {
  return (
    <>
        <div className="about__info grid">
            <div className="about__box">
                <i className="bx bx-award about__icon"></i>
                <h3 className="about__title">Career Stage</h3>
                <span className="about__subtitle">Entry-level</span>
            </div>

            <div className="about__box">
                <i className="bx bx-briefcase-alt about__icon"></i>
                <h3 className="about__title">Research</h3>
                <span className="about__subtitle">IEEE CICN 2026</span>
            </div>

            <div className="about__box">
                <i className="bx bx-book-open about__icon"></i>
                <h3 className="about__title">Education</h3>
                <span className="about__subtitle">BSc (Hons) IT</span>
            </div>
        </div>
    </>
  )
}

export default Info