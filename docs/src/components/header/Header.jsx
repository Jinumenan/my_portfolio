
import React, { useState, useEffect } from 'react';
import "./header.css";

export const Header = () => {

    // Toggle mobile menu
    const [Toggle, showMenu] = useState(false);

    // Active navigation link
    const [activeNav, setActiveNav] = useState("#home");

    // Header scroll effect and active section detection
    useEffect(() => {

        const handleScroll = () => {

            // Header background effect
            const header = document.querySelector(".header");

            if (header) {
                if (window.scrollY >= 80) {
                    header.classList.add("scroll-header");
                } else {
                    header.classList.remove("scroll-header");
                }
            }

            // Active navigation section
            const sections = document.querySelectorAll("section[id]");

            let currentSection = "#home";

            sections.forEach((section) => {
                const sectionTop = section.offsetTop - 150;

                if (window.scrollY >= sectionTop) {
                    currentSection = `#${section.id}`;
                }
            });

            setActiveNav(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);

    // Close menu after clicking a navigation link
    const handleNavClick = (section) => {
        setActiveNav(section);
        showMenu(false);
    };

    return (
        <header className="header">

            <nav className="nav container">

                {/* Logo */}
                <a href="#home" className="nav__logo">
                    JINUMENASARMA.V
                </a>

                {/* Navigation Menu */}
                <div className={Toggle ? "nav__menu show-menu" : "nav__menu"}>

                    <ul className="nav__list">

                        {[
                            ["Home", "#home"],
                            ["About", "#about"],
                            ["Skills", "#skills"],
                            ["Qualification", "#qualification"],
                            ["Portfolio", "#portfolio"],
                            ["Contact", "#contact"]
                        ].map(([name, section]) => (

                            <li className="nav__item" key={section}>
                                <a
                                    href={section}
                                    onClick={() => handleNavClick(section)}
                                    className={
                                        activeNav === section
                                            ? "nav__link active-link"
                                            : "nav__link"
                                    }
                                >
                                    {name}
                                </a>
                            </li>

                        ))}

                    </ul>

                    {/* Close Button */}
                    <button
                        className="nav__close"
                        onClick={() => showMenu(false)}
                        aria-label="Close navigation menu"
                    >
                        <i className="uil uil-times"></i>
                    </button>

                </div>

                {/* Mobile Toggle */}
                <button
                    className="nav__toggle"
                    onClick={() => showMenu(!Toggle)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={Toggle}
                >
                    <i className={Toggle ? "uil uil-times" : "uil uil-bars"}></i>
                </button>

            </nav>

        </header>
    );
};
