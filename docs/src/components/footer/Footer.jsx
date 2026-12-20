
import React from 'react';
import './footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">

                {/* LEFT: NAME AND COPYRIGHT */}
                <div className="footer__brand">
                    <h3 className="footer__title">
                        JINUMENASARMA.V
                    </h3>

                    <span className="footer__copy">
                        © 2025 Jinu. All rights reserved.
                    </span>
                </div>

                {/* CENTER: NAVIGATION */}
                <ul className="footer__links">
                    <li>
                        <a href="#home">Home</a>
                    </li>
                    <li>
                        <a href="#about">About</a>
                    </li>
                    
                    <li>
                        <a href="#qualification">Qualification</a>
                    </li>
                    
                </ul>

                {/* RIGHT: SOCIAL MEDIA */}
                <div className="footer__social">

                    <a
                        href="https://github.com/Jinumenan"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        <i className="bx bxl-github"></i>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/sarma036/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                    >
                        <i className="bx bxl-linkedin"></i>
                    </a>

                    <a
                        href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                    >
                        <i className="bx bxl-instagram"></i>
                    </a>

                </div>

            </div>
        </footer>
    );
};

export default Footer;
