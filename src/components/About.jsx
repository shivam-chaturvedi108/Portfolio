import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import profileImg from '../assets/image2.jpeg';

const About = () => {
  const skills = [
    'JavaScript (ES6+)', 'React', 'Node.js',
    'HTML & CSS', 'Bootstrap', 'Git & GitHub'
  ];

  return (
    <section id="about" className="about-section">
      <Container>
        <h2 className="section-title">About Me</h2>
        <Row className="mt-4">
          <Col md={7}>
            <div className="about-text">
              {/* <p>
                Hello! My name is Shivam Chaturvedi and I enjoy creating things that live on the internet. My interest in web development started back in 2024 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about HTML & CSS!
              </p> */}
              <p>
                I am a passionate B.Tech Second Year student who loves coding and building innovative solutions.<br></br>
                Education: B.Tech in Computer Science and Engineering from Shri Rmaswaroop Memorial College of Engineering and Management, Lucknow.<br></br>
                SGPA:8.1 upto 3rd Semester<br></br>
                Career Goal: To become a skilled software engineer and work on impactful projects.
              </p>
              <p>Here are a few technologies I've been working with recently:</p>
              <ul className="skills-list">
                {skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>
          </Col>
          <Col md={5} className="mt-5 mt-md-0 d-flex justify-content-center align-items-center">
            <div className="about-img-wrapper">
              <div className="img-overlay">
                <img
                  src={profileImg}
                  alt="Profile"
                  className="img-fluid about-img"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20300%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_1891b2c45e8%20text%20%7B%20fill%3A%23999%3Bfont-weight%3Anormal%3Bfont-family%3Avar(--bs-font-sans-serif)%2C%20sans-serif%3Bfont-size%3A15pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_1891b2c45e8%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23373940%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%22100.828125%22%20y%3D%22156%22%3E300x300%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E";
                  }}
                />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
