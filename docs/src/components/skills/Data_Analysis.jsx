
import React, { useState } from 'react';

const Data_Analysis = () => {

  const skills = [
    { name: 'Python', level: 'Intermediate' },
    { name: 'R Programming', level: 'Intermediate' },
    { name: 'SQL', level: 'Intermediate' },
    { name: 'Power BI', level: 'Advanced' },
    { name: 'Excel', level: 'Intermediate' },
    { name: 'Git', level: 'Intermediate' }
  ];

  const visibleSkills = 4;
  const remainingSkills = skills.length - visibleSkills;

  const [isAtTop, setIsAtTop] = useState(true);

  const handleScroll = (event) => {
    setIsAtTop(event.currentTarget.scrollTop <= 2);
  };

  return (
    <div className="skills__content">

      <h3 className="skills__title">
        Data Analysis
      </h3>

      <div
        className="skills__box"
        onScroll={handleScroll}
      >

        <div className="skills__group">

          {skills.map((skill, index) => (
            <div className="skills__data" key={index}>

              <i className="bx bx-badge-check"></i>

              <div>
                <h3 className="skills__name">
                  {skill.name}
                </h3>

                <span className="skills__level">
                  {skill.level}
                </span>
              </div>

            </div>
          ))}

        </div>

      </div>

      {remainingSkills > 0 && (
        <div
          className={`skills__more ${
            isAtTop ? '' : 'skills__more--hidden'
          }`}
        >
          + {remainingSkills} more skills
        </div>
      )}

    </div>
  );
};

export default Data_Analysis;
