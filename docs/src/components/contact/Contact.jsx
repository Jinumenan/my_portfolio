
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import "./contact.css";

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("Sending message...");

        emailjs
            .sendForm(
                'service_738b0tj',
                'template_mbs2f3u',
                form.current,
                {
                    publicKey: 'ZSamPHA3gsIzc00yy',
                }
            )
            .then(() => {
                setStatus("Message sent successfully!");
                form.current.reset();

                setTimeout(() => {
                    setStatus("");
                }, 4000);
            })
            .catch((error) => {
                console.error("EmailJS error:", error);
                console.error("Error details:", error.text || error.message);

                setStatus("Failed to send message. Please try again.");
            });
    };

    return (
        <section className="contact section home__bg" id="contact">

            <div className="contact__container container">

                {/* LEFT INTRODUCTION */}

                <div className="contact__intro">
                    <h2 className="section__title">
                        Get In Touch
                    </h2>

                    <span className="section__subtitle">
                        Contact Me
                    </span>

                    <p className="contact__description">
                        Have a project, collaboration, or opportunity in mind?
                        I'd love to hear from you.
                    </p>
                </div>

                {/* MIDDLE CONTACT DETAILS */}

                <div className="contact__content">

                    <div className="contact__info">

                        <a
                            href="mailto:Jinumenasarma@gmail.com"
                            className="contact__card"
                        >
                            <i className="bx bx-mail-send contact__card-icon"></i>

                            <div className="contact__card-details">
                                <h3 className="contact__card-title">Email</h3>
                                <span className="contact__card-data">
                                    Jinumenasarma@gmail.com
                                </span>
                            </div>

                            <i className="bx bx-right-arrow-alt contact__button"></i>
                        </a>

                         <a
                            href="https://wa.me/94762661826"
                            className="contact__card"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="bx bxl-whatsapp contact__card-icon"></i>

                            <div className="contact__card-details">
                                <h3 className="contact__card-title">Whatsapp</h3>
                                <span className="contact__card-data">
                                    +94 76 2661 826
                                </span>
                            </div>

                            <i className="bx bx-right-arrow-alt contact__button"></i>
                        </a>
                        
                        <a
                            href="https://www.linkedin.com/in/sarma036/"
                            className="contact__card"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="bx bxl-linkedin contact__card-icon"></i>

                            <div className="contact__card-details">
                                <h3 className="contact__card-title">LinkedIn</h3>
                                <span className="contact__card-data">
                                    linkedin.com/in/sarma036
                                </span>
                            </div>

                            <i className="bx bx-right-arrow-alt contact__button"></i>
                        </a>

                    </div>
                </div>

                {/* RIGHT CONTACT FORM */}

                <div className="contact__form-content">

                    <h3 className="contact__title">
                        Write Me Your Project
                    </h3>

                    <form
                        ref={form}
                        onSubmit={sendEmail}
                        className="contact__form"
                    >

                        <div className="contact__form-row">

                            <div className="contact__form-div">
                                <input
                                    type="text"
                                    name="name"
                                    className="contact__form-input"
                                    placeholder="Name"
                                    required
                                />
                            </div>

                            <div className="contact__form-div">
                                <input
                                    type="email"
                                    name="email"
                                    className="contact__form-input"
                                    placeholder="Email"
                                    required
                                />
                            </div>

                        </div>

                        <div className="contact__form-div contact__form-area">
                            <textarea
                                name="message"
                                rows="5"
                                className="contact__form-input"
                                placeholder="Write your note"
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="button button--flex">
                            Send Message
                            <i className="bx bx-right-arrow-alt button__icon"></i>
                        </button>

                        {status && (
                            <p className="contact__form-message">
                                {status}
                            </p>
                        )}

                    </form>
                </div>

            </div>
        </section>
    );
};

export default Contact;
