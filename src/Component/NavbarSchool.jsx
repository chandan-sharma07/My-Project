import React, { useState, useEffect } from 'react';
import { Navbar, Nav } from 'react-bootstrap';
import './NavbarSchool.css';
import SchoolLogo from './Image/SchoolLogo.jpg'; // Ensure correct path

const NavbarSchool = () => {
  const [activeKey, setActiveKey] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const handleSelect = (selectedKey) => {
    setActiveKey(selectedKey);
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      {/* Cloud Background */}
      <div className="cloud-background"></div>

      {/* Navbar */}
      <Navbar
        expand="lg"
        className={`school-navbar px-8 ${scrolled ? 'scrolled' : ''}`}
        fixed="top"
      >
        <Navbar.Brand href="#home" className="navbar-brand">
          <div className="brand-logo">
            <img src={SchoolLogo} alt="School Logo" />
          </div>
          <span className="brand-name">Apex Gurukul</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav
            className="ms-auto align-items-center nav-linkss-group"
            activeKey={activeKey}
            onSelect={handleSelect}
          >
            <Nav.Link eventKey="home" href="#home" className={`nav-links ${activeKey === 'home' ? 'active' : ''}`}>
              Home
            </Nav.Link>
            <Nav.Link eventKey="staff" href="#staff" className={`nav-links ${activeKey === 'staff' ? 'active' : ''}`}>
              Staff
            </Nav.Link>
            <Nav.Link eventKey="gallery" href="#gallery" className={`nav-links ${activeKey === 'gallery' ? 'active' : ''}`}>
              Gallery
            </Nav.Link>
            <Nav.Link eventKey="admission" href="#admission" className={`nav-links ${activeKey === 'admission' ? 'active' : ''}`}>
              Admission
            </Nav.Link>
            <Nav.Link 
              href="https://wa.me/6205525758?text=Hello,%20I%20am%20interested%20in%20admission%20for%20my%20child%20in%20your%20Playschool.%20Could%20you%20please%20provide%20more%20information?"
              className="cta-button"
              target="_blank"
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </div>
  );
};

export default NavbarSchool;
