import React, { useEffect, useState } from 'react'
import { projectsData, projectsNav } from './Data'
import { WorksItems } from './WorksItems'


export const Works = () => {
    const [item,setItem] = useState({name: "all"});
    const [projects, setProjects] = useState([]);
    const [active, setActive] = useState(0);

    const [showAll, setShowAll] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() =>{
        if (item.name === "all") {
            setProjects(projectsData);
        }

        else{
            const newProjects = projectsData.filter((project) => {
                return project.category.trim().toLowerCase() === item.name.trim().toLowerCase();
            }); 
            setProjects(newProjects);
        }
    },[item]);

    const handleClick = (e, index) => {
        setItem ({name: e.target.textContent.toLowerCase()});
        setActive(index);
    }

    const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <>
        <div className="work__filters">
            {projectsNav.map((item, index) =>{
                return (
                    <span 
                        onClick={(e) => {
                        handleClick(e, index);
                        }} 
                        className={`${active === index ? 'active-work' : ""} work__item`} 
                        key={index}
                        >
                        {item.name}
                    </span>
                )
            })}
        </div>

        <div className="work__container container grid">
            {visibleProjects.map((item) =>{
                return <WorksItems item ={item} key = {item.id}/>
            })}
        </div>
        {projects.length > 4 && (
            <div className="work__more">
                <button
                    className="button button--flex"
                    onClick={() => setIsModalOpen(true)}
                >
                    View All Projects
                    <i className="bx bx-right-arrow-alt"></i>
                </button>
            </div>
        )}

        {isModalOpen && (
            <div className="work__modal-overlay" onClick={() => setIsModalOpen(false)}>
                <div
                    className="work__modal"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        className="work__modal-close"
                        onClick={() => setIsModalOpen(false)}
                    >
                        <i className="bx bx-x"></i>
                    </button>

                    <h3 className="work__modal-title">All Projects</h3>

                    <div className="work__modal-container">
                        {projects.map((item) => (
                            <WorksItems item={item} key={item.id} />
                        ))}
                    </div>
                </div>
            </div>
        )}
    </>
  )
}
