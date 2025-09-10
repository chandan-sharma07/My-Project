import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-scroll'; // Import Link from react-scroll
import './SugFooter.css';

const Footer1 = () => (
  <footer className="footer-section">
    <div className="footer-main py-5">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4 mb-md-0">
            <h3 className="footer-heading">Apex Gurukul
            </h3>
            <p className="footer-about">
              We provide a nurturing environment where children discover the joy of learning through play, creativity, and exploration.
            </p>
          </Col>

          <Col lg={2} md={6} className="mb-4 mb-md-0">
            <h4 className="footer-subheading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="about" smooth={true} duration={500} style={{ cursor: 'pointer' }}>About Us</Link></li>
              <li><Link to="admission" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Admissions</Link></li>
              <li><Link to="programs" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Programs</Link></li>
              <li><Link to="events" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Events</Link></li>
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Gallery</Link></li>
              <li><Link to="contact" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Contact</Link></li>
            </ul>
          </Col>

          <Col lg={3} md={6} className="mb-4 mb-md-0">
            <h4 className="footer-subheading">Programs</h4>
            <ul className="footer-links">
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Playgroup</Link></li>
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Nursery</Link></li>
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Kindergarten</Link></li>
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Elementary School</Link></li>
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>After School Care</Link></li>
              <li><Link to="gallery" smooth={true} duration={500} style={{ cursor: 'pointer' }}>Summer Camp</Link></li>
            </ul>
          </Col>

          <Col lg={3} md={6}>
            <h4 className="footer-subheading">Contact With Us</h4>
            <br />
            <div className="newsletter">
              <h5>Subscribe to Newsletter</h5>
              <div className="input-group">
                <input type="email" className="form-control" placeholder="Your Email" />
                <div className="social-icons ms-1">
                  <a href="https://facebook.com" aria-label="Facebook"><FaFacebook style={{ width: '180%', height: '180%' }}/></a>
                  <a href="https://instagram.com" aria-label="Instagram"><FaInstagram style={{ width: '180%', height: '180%' }}/></a>
                  <a href="https://twitter.com" aria-label="Twitter"><FaTwitter style={{ width: '180%', height: '180%' }}/></a>
                  <a href="https://youtube.com" aria-label="YouTube"><FaYoutube style={{ width: '180%', height: '180%' }}/></a>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>

    <div className="footer-bottom py-3">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="mb-3 mb-md-0">
            <p className="mb-0">&copy; 2025 Apex Gurukul
            . All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </div>
  </footer>
);

export default Footer1;
