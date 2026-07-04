import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiAward, FiExternalLink } from 'react-icons/fi';

const Certificates = () => {
  const certificates = [
    {
      title: 'Deloitte-Data Analytics Job Simulation',
      issuer: 'Forage',
      date: 'June 6,2026',
      link: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_C84ZF7oNHwT7LJxRg_1780761715279_completion_certificate.pdf'
    },
    {
      title: 'MangoDB Overview:Core Concepts and Architecture',
      issuer: 'MangoDB',
      date: 'June 26, 2026',
      link: 'https://www.credly.com/badges/eed689cf-c592-441c-be19-01ed96718404/public_url'
    },
    {
      title: 'JPMorgan Chase & Co-Quantitative Research Job Simulation',
      issuer: 'Forage',
      date: ' June 7,2026',
      link: 'https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/bWqaecPDbYAwSDqJy_Sj7temL583QAYpHXD_C84ZF7oNHwT7LJxRg_1780832265221_completion_certificate.pdf'
    }
  ];

  return (
    <section id="certificates" className="projects-section">
      <Container>
        <h2 className="section-title">My Certificates</h2>
        <Row className="mt-5 g-4">
          {certificates.map((cert, index) => (
            <Col sm={12} md={6} lg={4} key={index}>
              <Card className="project-card h-100">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <FiAward style={{ color: 'var(--accent)', fontSize: '2.5rem' }} />
                    {cert.link !== '#' && (
                      <a href={cert.link} className="text-secondary-custom" style={{ fontSize: '1.2rem' }}>
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                  <Card.Title>{cert.title}</Card.Title>
                  <Card.Text className="flex-grow-1 mt-3" style={{ color: 'var(--text-secondary)' }}>
                    <strong>Issuer:</strong> {cert.issuer}
                    <br />
                    <strong>Date:</strong> {cert.date}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Certificates;
