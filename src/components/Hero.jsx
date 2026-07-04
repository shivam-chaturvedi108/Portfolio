import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import profileImg from '../assets/image1.jpeg';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center flex-column-reverse flex-md-row">
          <Col xs={12} md={7} lg={7} className="text-center text-md-start mt-5 mt-md-0">
            <p className="hero-subtitle">Hi, my name is</p>
            <h1 className="hero-title">Shivam Chaturvedi</h1>
            <h2 className="hero-title-secondary">Code.Build.Innovate</h2>
            <p className="hero-description mx-auto mx-md-0">
              Full Stack Developer with expertise in designing, developing, and deploying scalable web applications from frontend to backend.
            </p>
            <div className="mt-4">
              <a href="#projects" className="btn-custom me-3 mb-3 mb-md-0">Check out my work!</a>
              <a href="#contact" className="btn-custom-filled mb-3 mb-md-0">Hire Me</a>
            </div>
          </Col>
          <Col xs={12} md={5} lg={5} className="d-flex justify-content-center mb-4 mb-md-0">
            <img
              src={profileImg}
              alt="Shivam Chaturvedi"
              className="img-fluid rounded-circle shadow-lg"
              style={{ maxWidth: '320px', border: '3px solid var(--accent)' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
