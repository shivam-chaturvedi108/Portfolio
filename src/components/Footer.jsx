import React from 'react';
import { Container } from 'react-bootstrap';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer mt-5">
      <Container>
        <div className="social-links mb-4 d-flex justify-content-center">
          <a href="https://github.com/shivam-chaturvedi108"><FiGithub /></a>
          <a href="https://www.linkedin.com/in/shivam-chaturvedi-546830303"><FiLinkedin /></a>

          <a href="https://www.instagram.com/shivampandit_108?igsh=MXJ6ZmgyMzZyZWNnMg=="><FiInstagram /></a>
        </div>
        <p>
          <a
            href="https://github.com/shivam-chaturvedi108"
            className="text-secondary-custom"
            style={{ textDecoration: 'none', transition: 'color 0.3s ease' }}
            onMouseOver={(e) => e.target.style.color = 'var(--accent)'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            Designed & Built by Shivam Chaturvedi
          </a>
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
