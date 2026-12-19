import React, { useState, useEffect, useRef } from 'react';
import { projectsData, projectsNav } from './Data';
import { WorksItems } from './WorksItems';

export const Works = () => {

    const [active, setActive] = useState('all');
    const [remaining, setRemaining] = useState(0);

    const scrollRef = useRef(null);

    const filteredProjects = active === 'all'
        ? projectsData
        : projectsData.filter(
            (project) =>
                project.category.trim().toLowerCase() === active.toLowerCase()
        );

    // Calculate projects that have not yet been fully viewed
    const updateRemaining = () => {

        const container = scrollRef.current;

        if (!container) return;

        const cards = Array.from(
            container.querySelectorAll('.work__card')
        );

        const containerBottom = container.getBoundingClientRect().bottom;

        const viewedProjects = cards.filter((card) => {
            return card.getBoundingClientRect().bottom <= containerBottom + 1;
        }).length;

        setRemaining(Math.max(0, cards.length - viewedProjects));
    };

    // Reset scroll and update count when the filter changes
    useEffect(() => {

        const container = scrollRef.current;

        if (!container) return;

        container.scrollTop = 0;

        updateRemaining();

        container.addEventListener('scroll', updateRemaining);
        window.addEventListener('resize', updateRemaining);

        return () => {
            container.removeEventListener('scroll', updateRemaining);
            window.removeEventListener('resize', updateRemaining);
        };

    }, [active, filteredProjects.length]);

    return (
        <>
            {/* FILTER BUTTONS */}

            <div className="work__filters">

                {projectsNav.map((item) => (
                    <button
                        key={item.name}
                        className={`work__item ${
                            active === item.name ? 'active-work' : ''
                        }`}
                        onClick={() => setActive(item.name)}
                    >
                        {item.name}
                    </button>
                ))}

            </div>

            {/* SCROLLABLE PROJECT AREA */}

            <div
                className="work__scroll-container"
                ref={scrollRef}
            >

                <div className="work__container">

                    {filteredProjects.map((item) => (
                        <WorksItems
                            item={item}
                            key={item.id}
                        />
                    ))}

                </div>

            </div>

            {/* REMAINING PROJECT COUNT */}

            {remaining > 0 && (
                <div className="work__remaining">
                    +{remaining} more {remaining === 1 ? 'project' : 'projects'}
                </div>
            )}

        </>
    );
};