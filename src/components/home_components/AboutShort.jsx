
import { Link } from 'react-router-dom';
import { FiUser, FiAward, FiCheck } from 'react-icons/fi';
import aboutImg from '../../assets/mypic.jpg'; 


const AboutShort = () => {
  return (
    <section className="about-short section-padding bg-alt-color">
      <div className="container">
        <div className="row align-items-center g-5">
          
          {/* Left Side: Image with Decorative Elements */}
          <div className="col-lg-5">
            <div className="about-img-frame position-relative">
              <img 
                src={aboutImg} 
                alt="About Me" 
                className="img-fluid rounded-4 shadow-lg main-about-img" 
              />
              {/* Decorative Box */}
              <div className="experience-sticker bg-primary-color text-white p-4 rounded-4 shadow-lg d-none d-md-block">
                <FiAward className="fs-1 mb-2" />
                <h4 className="fw-bold mb-0">50+</h4>
                <p className="small mb-0">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="col-lg-7">
            <div className="ps-lg-4">
              <h6 className="text-primary-color fw-bold text-uppercase ls-2 mb-3 d-flex align-items-center">
                <FiUser className="me-2" /> About Me
              </h6>
              <h2 className="display-5 fw-bold text-dark mb-4">
                I am a Passionate <span className="text-accent-color">Visual Storyteller</span>
              </h2>
              <p className="lead text-muted mb-4">
                With over 3 years of experience in the design industry, I help brands communicate through clean, modern, and impactful visuals. My approach combines artistic creativity with strategic thinking.
              </p>

              <div className="about-features row g-3 mb-5">
                <div className="col-md-6">
                  <ul className="list-unstyled">
                    <li className="mb-2 d-flex align-items-center">
                      <FiCheck className="text-accent-color me-2 fw-bold" /> High-Quality Designs
                    </li>
                    <li className="mb-2 d-flex align-items-center">
                      <FiCheck className="text-accent-color me-2 fw-bold" /> Timely Delivery
                    </li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <ul className="list-unstyled">
                    <li className="mb-2 d-flex align-items-center">
                      <FiCheck className="text-accent-color me-2 fw-bold" /> Unlimited Support
                    </li>
                    <li className="mb-2 d-flex align-items-center">
                      <FiCheck className="text-accent-color me-2 fw-bold" /> Modern Aesthetics
                    </li>
                  </ul>
                </div>
              </div>

              <div className="d-flex gap-3 align-items-center">
                <Link to="/about" className="btn-custom btn-primary-custom px-5">
                  Read Full Story
                </Link>
                <Link to="/contact" className="text-dark fw-bold text-decoration-none border-bottom border-2 border-primary-color pb-1">
                  Hire Me Now
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutShort;