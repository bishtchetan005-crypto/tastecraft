import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo */}

        <div className="footer-box">

          <h2 className="footer-logo">TasteCraft</h2>

          <p>
            Bringing delicious food from the world's best chefs
            directly to your table. Fresh ingredients, authentic
            flavors, and unforgettable experiences.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-box">

          <h3>Quick Links</h3>

          <ul>

            <li>Home</li>

            <li>Menu</li>

            <li>Reviews</li>

            

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-box">

          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt className="icon"/> New Delhi, India
          </p>

          <p>
            <FaPhoneAlt className="icon"/> +91 9876543210
          </p>

          <p>
            <FaEnvelope className="icon"/> support@tastecraft.com
          </p>

        </div>

        {/* Social */}

        <div className="footer-box">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaYoutube />
            </a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 TasteCraft | Designed with ❤️ by TasteCraft Team

      </div>

    </footer>
  );
}

export default Footer;