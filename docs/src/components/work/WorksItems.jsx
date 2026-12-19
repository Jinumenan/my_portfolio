
import React from 'react';

export const WorksItems = ({ item }) => {

    return (

        <article className="work__card">

            {/* PROJECT IMAGE */}

            <div className="work__image-wrapper">

                {item.image ? (
                    <img
                        src={item.image}
                        alt={item.title}
                        className="work__img"
                    />
                ) : (
                    <div className="work__image-placeholder">
                        <i className="bx bx-image"></i>
                        <span>Project Preview</span>
                    </div>
                )}

            </div>

            {/* PROJECT INFORMATION */}

            <div className="work__info">

                <span className="work__category">
                    {item.category}
                </span>

                <h3 className="work__title">
                    {item.title}
                </h3>

                {/* PROJECT LINK */}

                <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work__button"
                >
                    View Project
                    <i className="bx bx-right-arrow-alt"></i>
                </a>

            </div>

        </article>

    );
};
