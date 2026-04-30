
import { Link } from 'react-router-dom';
import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiLinkedin, 
  FiMail, 
  FiPhone, 
  FiMapPin 
} from 'react-icons/fi';
import '../../styles/Header.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">
          
          {/* Column 1: Brand & About */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand mb-3">
              <h3 className="fw-bold text-white">DESIGN<span className="text-primary-color">ER.</span></h3>
            </div>
            <p className="text-muted mb-4">
              Visualizing your ideas into masterpieces. I specialize in branding, 
              UI/UX, and digital graphics that help your business stand out.
            </p>
            <div className="footer-socials d-flex gap-3">
              <a href="#" className="social-icon"><FiFacebook /></a>
              <a href="#" className="social-icon"><FiTwitter /></a>
              <a href="#" className="social-icon"><FiInstagram /></a>
              <a href="#" className="social-icon"><FiLinkedin /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6 offset-lg-1">
            <h5 className="fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Me</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Services</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/service/logo-design">Logo Design</Link></li>
              <li><Link to="/service/brand-identity">Branding</Link></li>
              <li><Link to="/service/ui-ux-design">UI/UX Design</Link></li>
              <li><Link to="/service/packaging-design">Packaging</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-4">Contact Info</h5>
            <ul className="list-unstyled footer-contact">
              <li className="d-flex align-items-center mb-3 text-muted">
                <FiMapPin className="text-primary-color me-3" />
                Dhaka, Bangladesh
              </li>
              <li className="d-flex align-items-center mb-3 text-muted">
                <FiPhone className="text-primary-color me-3" />
                +880 123 456 789
              </li>
              <li className="d-flex align-items-center mb-3 text-muted">
                <FiMail className="text-primary-color me-3" />
                hello@designer.com
              </li>
            </ul>
          </div>

        </div>

        <hr className="mt-5 mb-4 border-secondary opacity-25" />

        {/* Bottom Footer */}
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="small text-muted mb-0">
              © {currentYear} All rights reserved. Built with ❤️ for Designers.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <ul className="list-inline mb-0 small">
              <li className="list-inline-item"><a href="#" className="text-muted text-decoration-none">Privacy Policy</a></li>
              <li className="list-inline-item ms-3"><a href="#" className="text-muted text-decoration-none">Terms of Use</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;