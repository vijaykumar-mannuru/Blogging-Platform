import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="desktop-footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3>Products</h3>
          <ul>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Customer
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Docs
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="subfot">
                Request a Demo
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>About Us</h3>
          <ul>
            <li>
              <a href="#" className="subfot">
                Our Story
              </a>
            </li>
            <li>
              <a href="#" className="subfot">
                Our Team
              </a>
            </li>
            <li>
              <a href="#" className="subfot">
                Our Mission
              </a>
            </li>
            <li>
              <a href="#" className="subfot">
                Our Vision
              </a>
            </li>
            <li>
              <a
                href="mailto:vijaykumar.mannuru2005@gmail.com"
                className="subfot"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Resources</h3>
          <ul>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Whitepapers
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Webinars
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Case Studies
              </a>
            </li>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                FAQs
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Connect With Us</h3>
          <ul>
            <li>
              <a
                href="https://github.com/vijaykumar-mannuru"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>

            <li>
              <a
                href="https://www.linkedin.com/in/vijay-mannuru-77b355405/"
                className="subfot"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>

            <li>
              <a
                href="mailto:vijaykumar.mannuru2005@gmail.com"
                className="subfot"
              >
                Gmail
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-info">
        <p>
          &copy; 2026 @ Made By{" "}
          <a
            href="https://github.com/vijaykumar-mannuru"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vijay Kumar
          </a>
        </p>

        <p>
          For any issue kindly send mail to{" "}
          <a href="mailto:vijaykumar.mannuru2005@gmail.com">
            vijaykumar.mannuru2005@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;