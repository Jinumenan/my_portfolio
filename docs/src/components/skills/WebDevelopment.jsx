
import React, { useState } from 'react';

const WebDevelopment = () => {

  const skills = [
    { name: 'UI/UX Design', level: 'Intermediate' },
    { name: 'HTML', level: 'Intermediate' },
    { name: 'CSS', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Basic' },
    { name: 'MERN', level: 'Intermediate' },
    { name: 'MongoDB', level: 'Intermediate' },
    { name: 'Figma', level: '' }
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
        Web Development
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

                {skill.level && (
                  <span className="skills__level">
                    {skill.level}
                  </span>
                )}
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

export default WebDevelopment;
