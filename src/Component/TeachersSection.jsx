import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const TeachersSection = () => {
  return (
    <div className="container my-5">
      <div className="card shadow-lg" style={{borderRadius: '20px'}}>
        {/* Header with school-themed background */}
        <div className="card-header text-white" style={{
          background: 'linear-gradient(135deg, #3a7bd5, #00d2ff)',
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px',
          padding: '2rem'
        }}>
          <h2 className="text-center display-4 fw-bold">Our Wonderful Teachers</h2>
          <p className="text-center mb-0 fs-5">The superheroes who help us learn and grow!</p>
        </div>
        
        <div className="card-body" style={{backgroundColor: '#f9f9f9'}}>
          {/* Hero Section with Teacher Image Placeholder */}
          <section className="text-center mb-5">
            <div className="p-4 rounded" style={{backgroundColor: '#e3f2fd'}}>
              <img 
                src="https://img.freepik.com/free-vector/hand-drawn-teacher-illustration_23-2149453452.jpg" 
                alt="Happy Teacher" 
                className="img-fluid mb-3" 
                style={{maxHeight: '200px'}}
              />
              <h3 className="text-primary">Teachers Make Learning Fun!</h3>
              <p className="lead">Every day, our teachers help us discover new things about the world</p>
            </div>
          </section>

          {/* What Teachers Do - Kid-friendly version */}
          <section className="mb-5">
            <h3 className="mb-4 text-center" style={{color: '#3a7bd5'}}>
              <i className="bi bi-mortarboard-fill me-2"></i> What Teachers Do For Us
            </h3>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="p-3 h-100 rounded" style={{backgroundColor: '#fff', borderLeft: '5px solid #4CAF50'}}>
                  <h4 className="d-flex align-items-center">
                    <span className="me-2">📖</span> They Teach Us
                  </h4>
                  <ul className="list-unstyled">
                    <li className="mb-2">• Show us how to read and write</li>
                    <li className="mb-2">• Explain math and science</li>
                    <li>• Help us understand the world</li>
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <div className="p-3 h-100 rounded" style={{backgroundColor: '#fff', borderLeft: '5px solid #FF9800'}}>
                  <h4 className="d-flex align-items-center">
                    <span className="me-2">💖</span> They Care For Us
                  </h4>
                  <ul className="list-unstyled">
                    <li className="mb-2">• Help when we're confused</li>
                    <li className="mb-2">• Cheer us up when we're sad</li>
                    <li>• Keep our classroom happy</li>
                  </ul>
                </div>
              </div>
              <div className="col-md-4">
                <div className="p-3 h-100 rounded" style={{backgroundColor: '#fff', borderLeft: '5px solid #9C27B0'}}>
                  <h4 className="d-flex align-items-center">
                    <span className="me-2">🎨</span> They Make Learning Fun
                  </h4>
                  <ul className="list-unstyled">
                    <li className="mb-2">• Plan exciting activities</li>
                    <li className="mb-2">• Tell interesting stories</li>
                    <li>• Help us be creative</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Meet Our Teachers - Cards with photos */}
          <section className="mb-5">
            <h3 className="mb-4 text-center" style={{color: '#3a7bd5'}}>
              <i className="bi bi-people-fill me-2"></i> Types of Teachers We Have
            </h3>
            <div className="row g-4">
              <div className="col-md-3 col-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mx-auto mb-3" style={{
                      width: '80px', 
                      height: '80px',
                      backgroundColor: '#FFD54F',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{fontSize: '2rem'}}>👩‍🏫</span>
                    </div>
                    <h5>Class Teacher</h5>
                    <p className="small">Our main teacher who knows us best</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mx-auto mb-3" style={{
                      width: '80px', 
                      height: '80px',
                      backgroundColor: '#81C784',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{fontSize: '2rem'}}>🧪</span>
                    </div>
                    <h5>Science Teacher</h5>
                    <p className="small">Shows us cool experiments</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mx-auto mb-3" style={{
                      width: '80px', 
                      height: '80px',
                      backgroundColor: '#64B5F6',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{fontSize: '2rem'}}>⚽</span>
                    </div>
                    <h5>Sports Teacher</h5>
                    <p className="small">Keeps us active and healthy</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3 col-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body text-center">
                    <div className="mx-auto mb-3" style={{
                      width: '80px', 
                      height: '80px',
                      backgroundColor: '#BA68C8',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{fontSize: '2rem'}}>🎨</span>
                    </div>
                    <h5>Art Teacher</h5>
                    <p className="small">Helps us express ourselves</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why We Love Our Teachers */}
          <section className="mb-5">
            <h3 className="mb-4 text-center" style={{color: '#3a7bd5'}}>
              <i className="bi bi-heart-fill me-2"></i> Why We Love Our Teachers
            </h3>
            <div className="row">
              <div className="col-md-6 mb-3">
                <div className="p-4 h-100 rounded" style={{backgroundColor: '#E8F5E9'}}>
                  <h4 className="d-flex align-items-center">
                    <span className="me-2" style={{color: '#FF5252'}}>❤️</span> 
                    They're Always There
                  </h4>
                  <p>Our teachers help us every day, even when things are hard. They explain things until we understand and never give up on us.</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="p-4 h-100 rounded" style={{backgroundColor: '#E3F2FD'}}>
                  <h4 className="d-flex align-items-center">
                    <span className="me-2" style={{color: '#FF9800'}}>✨</span> 
                    They Make School Fun
                  </h4>
                  <p>With games, stories, and exciting projects, our teachers make learning an adventure we look forward to every day.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Thank You Section with Student Drawings */}
          <section className="text-center py-5 mb-4 rounded" style={{
            background: 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
            border: '2px dashed #3a7bd5'
          }}>
            <h3 className="mb-4" style={{color: '#3a7bd5'}}>Thank You, Teachers!</h3>
            
            <div className="row justify-content-center mb-4">
              <div className="col-md-8">
                <div className="p-3 bg-white rounded shadow-sm">
                  <p className="lead mb-0">
                    "Our teachers are the best! They help us learn, make us laugh, and take care of us like we're their own kids. We're so lucky to have them!"
                  </p>
                  <p className="mt-2 mb-0 fst-italic">- From all the students</p>
                </div>
              </div>
            </div>
            
            <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
              {/* Placeholder for student drawings - in a real app these would be actual images */}
              <div style={{
                width: '120px',
                height: '120px',
                backgroundColor: '#FFEB3B',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '3px solid #FFC107'
              }}>
                <span style={{fontSize: '3rem'}}>👩‍🏫</span>
              </div>
              <div style={{
                width: '120px',
                height: '120px',
                backgroundColor: '#E1BEE7',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '3px solid #BA68C8'
              }}>
                <span style={{fontSize: '3rem'}}>📚</span>
              </div>
              <div style={{
                width: '120px',
                height: '120px',
                backgroundColor: '#BBDEFB',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '3px solid #64B5F6'
              }}>
                <span style={{fontSize: '3rem'}}>🏫</span>
              </div>
            </div>
            
            <button className="btn btn-lg btn-primary px-4">
              <i className="bi bi-printer-fill me-2"></i> Print Our Thank You Card
            </button>
          </section>
        </div>

        <div className="card-footer text-center py-3" style={{backgroundColor: '#e9ecef'}}>
          <p className="mb-0 small">
            Made with ❤️ by [Your School Name] Students | 
            <a href="#share" className="text-decoration-none ms-2">Share with your teacher</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeachersSection;