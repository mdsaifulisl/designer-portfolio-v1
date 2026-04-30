import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiDownload } from 'react-icons/fi'; 

// img
import heroImg from '../../assets/hero.webp';

const Hero = () => {
  return (
    <section className="hero-section mb-5"> 
      <div className="container">
        <div className="row align-items-center hero_row">
          
          {/* Text Content */}
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="hero-content">
              <h6 className="hero-subtitle">
                <span>NEW</span> Creative Graphic Designer
              </h6>
              <h1 className="hero-title">
                Visualizing <br /> 
                <span className="text-primary-color">Your Ideas</span> Into <br />
                <span className="text-accent-color">Masterpieces.</span>
              </h1>
              <p className="hero-description text-muted">
                I am a professional Graphic Designer. I help businesses reach new heights 
                through unique brand identity, social media assets, and innovative packaging designs.
              </p>
              
              <div className="hero-btns d-flex flex-wrap gap-3">
                <Link to="/portfolio" className="btn-custom btn-primary-custom d-flex align-items-center gap-2">
                  View My Works <FiArrowUpRight />
                </Link>
                <a href="/resume.pdf" className="btn-custom btn-outline-dark d-flex align-items-center gap-2">
                  Download CV <FiDownload />
                </a>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="col-lg-5 order-1 order-lg-2 text-center">
            <div className="hero-image-wrapper">
              <div className="image-blob">
                <img 
                  src={heroImg} 
                  alt="Designer Profile" 
                  className="img-fluid"
                />
              </div>
              
              {/* Floating Badge (Experience) */}
              <div className="exp-badge">
                <h3>3+</h3>
                <p>Years of <br /> Experience</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;