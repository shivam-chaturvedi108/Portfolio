import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { FaFolder } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'SME Business Copilot',
      description: 'An interactive, AI-driven Business Copilot and Analytics Dashboard designed for Small and Medium Enterprises (SMEs). This application showcases a multi-agent AI system that translates natural language business queries into actionable insights, data visualizations, database queries, and automated marketing workflows.',
      tech: ['React', 'Python', 'Vite', 'Vanilla CSS', 'Oxlint'],
      github: 'https://github.com/shivam-chaturvedi108/Capstone-Project.git',
      external: 'https://aicopilotassistant.vercel.app'
    },

    {
      title: 'Shivams Music Player',
      description: 'Shivam’s Music Player is a simple, elegant, and user-friendly music application designed to enhance your listening experience. With its clean interface and smooth functionality, it allows users to play, pause, skip, and control songs effortlessly.',
      tech: ['HTML', 'CSS', 'Javascript'],
      github: 'https://github.com/shivam-chaturvedi108/Custom-Music-Player.git',
      external: 'none'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <Container>
        <h2 className="section-title">My Projects</h2>
        <Row className="mt-5 g-4">
          {projects.map((project, index) => (
            <Col md={6} lg={4} key={index}>
              <Card className="project-card h-100">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <FaFolder style={{ color: 'var(--accent)', fontSize: '2.5rem' }} />
                    <div>
                      <a href={project.github} className="text-secondary-custom me-3" style={{ fontSize: '1.2rem' }}>
                        <FiGithub />
                      </a>
                      <a href={project.external} className="text-secondary-custom" style={{ fontSize: '1.2rem' }}>
                        <FiExternalLink />
                      </a>
                    </div>
                  </div>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text className="flex-grow-1 mt-3">
                    {project.description}
                  </Card.Text>
                  <div className="tech-stack">
                    {project.tech.map((t, i) => (
                      <span key={i}>{t}</span>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;
