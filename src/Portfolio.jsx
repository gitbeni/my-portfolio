import React from 'react'
import { Container, Navbar, Nav, Row, Card, Col, Button, Form  } from 'react-bootstrap'

function Portfolio() {

  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"];

  const portfolios = [
              { title: "Weather App", desc: "React app with OpenWeather API" },
              { title: "Todo List", desc: "CRUD Todo app with local storage" },
              { title: "Portfolio Website", desc: "Responsive portfolio site" }
            ];

  return (
    <div>
       {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
        <Container>
          <Navbar.Brand href="#home">Daniel Raj</Navbar.Brand>
          {/* Toggle Button */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          {/* Collapse Items */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#skills">Skills</Nav.Link>
              <Nav.Link href="#portfolio">Portfolio</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Header Section */}
      <section id="home" className="text-center p-5 bg-dark text-light">
        <img
          src="src\assets\image.png"
          alt="profile"
          className="rounded-circle border border-3 border-success mb-3 profile-img"
        />
        <h1>BENITTA I</h1>
        <p>Fullstack Developer | Passionate Coder</p>
        <Button variant="success" className="me-2">Hire Me</Button>
        <Button variant="outline-light">Download CV</Button>
      </section>

       {/* Skills Section */}
       <section id="skills" className="p-5 bg-light text-dark">
        <Container>
          <h2 className="text-center mb-4 text-success">SKILLS</h2>
          <Row className="g-3 text-center">
            {skills.map((skill, i) => (
              <Col xs={6} md={4} key={i}>
              <div>{skill}</div>
              </Col>
            ))}
          </Row>
        </Container>
       </section>

        {/* Portfolio Section */}
      <section id="portfolio" className="p-5 bg-dark text-light">
        <Container>
          <h2 className="text-center mb-4 text-success">PORTFOLIO</h2>
          <Row className="g-4">
            {portfolios.map((project, i)=> (
              <Col md={4} key={i}>
                <Card className="h-100 bg-secondary text-light shadow-sm">
                  <Card.Img variant="top" src="https://via.placeholder.com/400x200" />
                  <Card.Body>
                    <Card.Title>{project.title}</Card.Title>
                    <Card.Text>{project.desc}</Card.Text>
                    <Button variant="success">View Project</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

       {/* Contact Section */}
      <section id="contact" className="p-5 bg-light text-dark">
        <Container>
          <h2 className="text-center mb-4 text-success">Contact Me</h2>
          <Row className="justify-content-center">
            <Col md={6}>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Write your message..." />
                </Form.Group>
                <Button variant="success" type="submit">Send Message</Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Footer */}
      <footer className="text-center p-3 bg-dark footer-text">
        © 2025 benitta. All Rights Reserved.
      </footer>

    </div>
  )
}

export default Portfolio