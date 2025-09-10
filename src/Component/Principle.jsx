import React from 'react';
import './Principle.css';
import principalImg from './Image/Principle.jpg'
import { Container, Row, Col } from 'react-bootstrap';

const Principal = () => {
  return (
    <section className="principal-section py-5">
      <Container>
        <h2 className="text-center mb-4">Meet Our Principal</h2>
        <Row className="align-items-center">
          <Col md={5} className="text-center mb-4 mb-md-0">
            <img src={principalImg} alt="Principal" className="img-fluid principal-img rounded-circle shadow" />
          </Col>
          <Col md={7}>
            <h4 className="principal-name">Mrs. Gyanika Sinha</h4>
            <p className="principal-message">
              "Education is the most powerful weapon we can use to change the world. At our school, we nurture young minds
              with care, knowledge, and discipline. We believe in learning through creativity and values."
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Principal;
