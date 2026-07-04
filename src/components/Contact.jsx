import React from 'react';
import { Container } from 'react-bootstrap';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <Container>
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-desc mt-4">
          I'm actively looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:[shivamchaturvedi3499@gmail.com]" className="btn-custom mt-4">
          Say Hello
        </a>
      </Container>
    </section>
  );
};

export default Contact;
