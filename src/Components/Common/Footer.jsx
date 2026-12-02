import { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import logo from "../../assets/logo.jpeg";

const services = [
  { name: "Clinical Psychology", slug: "clinical-psychology" },
  { name: "Child Psychology", slug: "child-psychology" },
  { name: "Adolescent Psychology", slug: "adolescent-psychology" },
  { name: "Educational Psychology", slug: "educational-psychology" },
  { name: "Counselling Psychology", slug: "counselling-psychology" },
  { name: "Neuropsychology", slug: "neuropsychology" },
  { name: "Forensic Psychology", slug: "forensic-psychology" },
  { name: "Health Psychology", slug: "health-psychology" },
  { name: "Industrial & Organisational Psychology", slug: "industrial-organisational-psychology" },
  { name: "Sports Psychology", slug: "sports-psychology" },
  { name: "Rehabilitation Psychology", slug: "rehabilitation-psychology" },
  { name: "Geropsychology", slug: "geropsychology" },
  { name: "Family Psychology", slug: "family-psychology" },
  { name: "Addiction Psychology", slug: "addiction-psychology" },
  { name: "Community Psychology", slug: "community-psychology" },
];

function Footer() {
  const [showAllServices, setShowAllServices] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <a href="#home" className="footer-logo-link">
            <img src={logo} alt="Man Ki Baat Logo" className="footer-logo" />
            <span className="footer-brand-name">MAN KI BAAT</span>
          </a>

          <p className="footer-description">
            Child Development &amp; Mental Health Wellness Center. We are
            committed to supporting children, adolescents, individuals and
            families through counselling and mental wellness services.
          </p>
        </div>

        {/* Links Section */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Our Services</Link>
          <Link to="/counsellor">Counsellor</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          {services.slice(0, 5).map((service) => (
            <Link
              key={service.slug}
              to={`/specialisations/${service.slug}`}
            >
              {service.name}
            </Link>
          ))}

          <div
            id="footer-more-services"
            className={`footer-more-services ${showAllServices ? "expanded" : ""}`}
            aria-hidden={!showAllServices}
          >
            <div className="footer-more-services-inner">
              {services.slice(5).map((service) => (
                <Link
                  key={service.slug}
                  to={`/specialisations/${service.slug}`}
                  tabIndex={showAllServices ? 0 : -1}
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="footer-toggle-btn"
            onClick={() => setShowAllServices((prev) => !prev)}
            aria-expanded={showAllServices}
            aria-controls="footer-more-services"
          >
            <span>{showAllServices ? "Show Less" : "Show More"}</span>
            <svg
              className={`footer-toggle-icon ${showAllServices ? "expanded" : ""}`}
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <strong>Address</strong>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Dr.%20Paul%20Path%2C%20369%2C%20Prince%20Anwar%20Shah%20Road%2C%20Kolkata%20-%207000%20004"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dr. Punam Kumari
              <br />
              369, Prince Anwar Shah Road,
              <br />
              Kolkata - 7000 004
            </a>
          </p>

          <div className="footer-directions-actions">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Dr.%20Paul%20Path%2C%20369%2C%20Prince%20Anwar%20Shah%20Road%2C%20Kolkata%20-%207000%20004"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-directions-btn"
            >
              <svg
                className="footer-directions-icon"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 2v20" />
                <path d="M12 5h7l2 3-2 3h-7" />
                <path d="M12 13H5l-2 3 2 3h7" />
              </svg>
              <span>Get directions</span>
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Dr.%20Paul%20Path%2C%20369%2C%20Prince%20Anwar%20Shah%20Road%2C%20Kolkata%20-%207000%20004"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-view-map-btn"
            >
              View map
            </a>
          </div>

          <p>
            <strong>Phone</strong>
            <a href="tel:+919330701250">+91 9330701250</a>
          </p>

          <p>
            <strong>Email</strong>
            <a href="mailto:varunkumar.kol@gmail.com">varunkumar.kol@gmail.com</a>
          </p>

          <Link to="/contact" className="footer-contact-button">
            Book an Appointment
          </Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} Man Ki Baat. All rights reserved &amp; design and
          developed by{" "}
          <a
            href="https://webappssoft.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-wass-link"
          >
            WASS
          </a>
        </p>

        <a href="#home" className="footer-back-top">
          Back to Top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
