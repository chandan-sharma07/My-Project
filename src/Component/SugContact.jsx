import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import "./Footer.css";
import './SugContact.css';

export default function Footer() {
    return (
        <div id="contact" className="container" style={{ marginTop: "8rem" }}>
            <div className="text-center">
                <h1 className="footer-title">Get in Touch</h1>
                <p className="footer-subtext">
                    We'd love to hear from you — let's make your child's first step unforgettable!
                </p>
            </div>

            <div className="row mt-5">
                {/* Left Section */}
                <div className="col-md-6">
                    <h2 className="footer-section-heading">Call, Write or Visit Us :</h2>
                    <p className="footer-desc-text">
                        We’re always here to answer your questions and welcome you with a smile!
                    </p>

                    <h5 className="footer-contact">
                        <FaPhoneAlt className="icon" /> <strong>Phone:</strong> +91 98765 43210
                    </h5>

                    <h5 className="footer-contact mt-3">
                        <MdEmail className="icon" style={{ color: "#FEC247" }} />
                        <strong>Email:</strong> playschool@gmail.com
                    </h5>

                    <h5 className="footer-contact mt-3">
                        <FaLocationDot className="icon" />
                        <strong>Address:</strong> 123, Rainbow Lane, Happy Town, India 400001
                    </h5>
                </div>

                {/* Right Section - Form */}
                <div className="col-md-6 mt-4 mt-md-0">
                    <div className="form-box-footer mx-auto">
                        <h2 className="form-heading">Reach out to us -</h2>
                        <form className="text-center">
                            <div className="mb-4">
                                <input
                                    type="text"
                                    className="form-control custom-input"
                                    placeholder="Name"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <input
                                    type="number"
                                    className="form-control custom-input"
                                    placeholder="Phone Number"
                                    required
                                />
                            </div>
                            <div className="mb-5">
                                <input
                                    type="email"
                                    className="form-control custom-input"
                                    placeholder="Email"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="submit-btn"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
