import React, { useState } from 'react';
import { Container, Row, Col, Modal, Button } from 'react-bootstrap';
import { FaExpand, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Gallery.css';
import Classroom1 from './Image/Classroom1.jpg';
import Classroom2 from './Image/Classroom2.jpg';
import Classroom3 from './Image/Classroom3.jpg';
import Sports from './Image/Sports.jpg';
import Outline from './Image/Outline.jpg';
import Outline2 from './Image/Outline2.jpg';
import Creativity from './Image/Creativity.jpg';
import Creativity2 from './Image/Creativity2.jpg';
import Creativity3 from './Image/Creativity3.jpg';
import Faculty from './Image/Faculty.jpg';
import Activity from './Image/Activity.jpg';
import Event from './Image/Events.jpg';

const galleryImages = [
  { id: 1, src: Classroom1, alt: 'Children in classroom activity', category: 'classroom' },
  { id: 2, src: Faculty, alt: 'School playground', category: 'facilities' },
  { id: 3, src: Activity, alt: 'Annual day performance', category: 'events' },
  { id: 4, src: Event, alt: 'Science fair exhibition', category: 'activities' },
  { id: 5, src: Sports, alt: 'Sports day competition', category: 'sports' },
  { id: 6, src: Creativity, alt: 'Art and craft display', category: 'creativity' },
  { id: 13, src: Creativity2, alt: 'Art and craft display', category: 'creativity' },
  { id: 14, src: Creativity3, alt: 'Art and craft display', category: 'creativity' },
  { id: 7, src: Outline, alt: 'Field trip excursion', category: 'outings' },
  { id: 15, src: Outline2, alt: 'Field trip excursion', category: 'outings' },
  { id: 8, src: Classroom2, alt: 'Music class session', category: 'classroom' },
  { id: 9, src: Classroom3, alt: 'Music class session', category: 'classroom' },
];

const Gallery = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  const handlePrev = () => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[prevIndex]);
  };

  const handleNext = () => {
    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section id="gallery" className="gallery-section py-5">
      <Container fluid className="px-lg-5 px-xl-10">
        <div className="text-center mb-5">
          <h2 className="sections-title">
            Peek into our world of smiles, <br /> giggles, and joyful learning moments!
          </h2>
          <div className="gallery-filter mt-5">
            {['all', 'classroom', 'sports', 'outings', 'creativity'].map(category => (
              <Button
                key={category}
                variant={activeCategory === category ? 'primary' : 'outline-primary'}
                onClick={() => setActiveCategory(category)}
                className="me-3 mb-3 filter-btn"
              >
                {category === 'all' ? 'All' : category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <Row className="g-4">
          {filteredImages.map(image => (
            <Col lg={4} md={6} key={image.id}>
              <div className="gallery-item" onClick={() => handleImageClick(image)}>
                <img src={image.src} alt={image.alt} className="img-fluid" />
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Modal for viewing image */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        {selectedImage && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>
                <FaExpand /> {selectedImage.alt}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="img-fluid modal-image"
              />
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handlePrev}>
                <FaChevronLeft />
              </Button>
              <Button variant="secondary" onClick={handleNext}>
                <FaChevronRight />
              </Button>
              <Button variant="primary" onClick={() => setShowModal(false)}>
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </section>
  );
};

export default Gallery;
