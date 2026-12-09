import React, { useState, useEffect } from 'react'
import "./header.css";



export const Header = () => {

    

    // ======== Change Backgoround Header =====
    window.addEventListener("scroll", function (){
        const header = document.querySelector(".header");

        //when the scroll is higher than 200 viewport height, add the show-header class to a tag with the header tag.
        if (this.scrollY >= 80) header.classList.add
        ("scroll - header");
        
        else header.classList.remove("scroll - header")
        
    })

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

                        <li className="nav__item">
                            <a
                                href="#home"
                                onClick={() => handleNavClick("#home")}
                                className={activeNav === "#home" ? "nav__link active-link" : "nav__link"}
                            >
                                Home
                            </a>
                        </li>

                        <li className="nav__item">
                            <a
                                href="#about"
                                onClick={() => handleNavClick("#about")}
                                className={activeNav === "#about" ? "nav__link active-link" : "nav__link"}
                            >
                                About
                            </a>
                        </li>

                        <li className="nav__item">
                            <a
                                href="#skills"
                                onClick={() => handleNavClick("#skills")}
                                className={activeNav === "#skills" ? "nav__link active-link" : "nav__link"}
                            >
                                Skills
                            </a>
                        </li>

                        <li className="nav__item">
                            <a
                                href="#qualification"
                                onClick={() => handleNavClick("#qualification")}
                                className={activeNav === "#qualification" ? "nav__link active-link" : "nav__link"}
                            >
                                Qualification
                            </a>
                        </li>

                        <li className="nav__item">
                            <a
                                href="#portfolio"
                                onClick={() => handleNavClick("#portfolio")}
                                className={activeNav === "#portfolio" ? "nav__link active-link" : "nav__link"}
                            >
                                Portfolio
                            </a>
                        </li>

                        <li className="nav__item">
                            <a
                                href="#contact"
                                onClick={() => handleNavClick("#contact")}
                                className={activeNav === "#contact" ? "nav__link active-link" : "nav__link"}
                            >
                                Contact
                            </a>
                        </li>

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
                    <i className={Toggle ? "uil uil-times" : "uil uil-apps"}></i>
                </button>

            </nav>

        </header>
    );

}
