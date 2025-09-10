import React from 'react';
import { Container, Carousel, Row, Col } from 'react-bootstrap';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import './Testimonial.css';

const testimonials = [
  {
    id: 1,
    quote: "My child has blossomed since joining this school. The teachers are incredibly nurturing and the curriculum balances learning with play perfectly.",
    author: "Priya Sharma",
    role: "Mother of Aarav (Nursery)",
    rating: 5,
    image: "https://images.pexels.com/photos/14983798/pexels-photo-14983798/free-photo-of-a-man-with-curly-hair-leaning-against-a-wall.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    quote: "The school's focus on holistic development is remarkable. My daughter now looks forward to Mondays! The facilities and safety measures are excellent.",
    author: "Rahul Patel",
    role: "Father of Ananya (KG)",
    rating: 5,
    image: "https://images.pexels.com/photos/14983798/pexels-photo-14983798/free-photo-of-a-man-with-curly-hair-leaning-against-a-wall.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    quote: "As an educator myself, I'm impressed with their teaching methodology. My son's reading skills improved dramatically within just 3 months.",
    author: "Neha Gupta",
    role: "Mother of Vihaan (Grade 1)",
    rating: 4,
    image: "https://images.pexels.com/photos/14983798/pexels-photo-14983798/free-photo-of-a-man-with-curly-hair-leaning-against-a-wall.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 4,
    quote: "The communication from school is outstanding. We get regular updates about our child's progress through the parent portal and weekly newsletters.",
    author: "Sanjay Verma",
    role: "Father of Diya (Playgroup)",
    rating: 5,
    image: "https://images.pexels.com/photos/14983798/pexels-photo-14983798/free-photo-of-a-man-with-curly-hair-leaning-against-a-wall.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

const Testimonials = () => (
  <section id="testimonials" className="testimonials-section py-5">
    <Container>
      <div className="text-center mb-5">
        <h2 className="section-title">What Parents Say</h2>
        <p className="section-subtitle">Hear from our happy school community</p>
      </div>

      <Row className="justify-content-center">
        <Col lg={10}>
          <Carousel indicators={false} interval={5000} pause={false}>
            {testimonials.map((testimonial) => (
              <Carousel.Item key={testimonial.id}>
                <div className="testimonial-card">
                  <div className="testimonial-content">
                    <FaQuoteLeft className="quote-icon" />
                    <p className="testimonial-text">{testimonial.quote}</p>
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={i < testimonial.rating ? "star-filled" : "star-empty"} 
                        />
                      ))}
                    </div>
                    <div className="author-info">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.author} 
                        className="author-image"
                      />
                      <div>
                        <h5 className="author-name">{testimonial.author}</h5>
                        <p className="author-role">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Testimonials;