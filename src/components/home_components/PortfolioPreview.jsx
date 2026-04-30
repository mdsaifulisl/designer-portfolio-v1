
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPlus } from 'react-icons/fi';
import portfolioData from '../../data/portfolio.json';


const PortfolioPreview = () => {
  // Only showing the first 4 items for the preview
  const featuredProjects = portfolioData.slice(0, 4);

  return (
    <section className="portfolio-preview section-padding bg-white">
      <div className="container">
        
        {/* Header */}
        <div className="row mb-5 align-items-end">
          <div className="col-lg-6">
            <h6 className="text-primary-color fw-bold text-uppercase ls-2 mb-2">My Portfolio</h6>
            <h2 className="display-5 fw-bold text-dark">Featured <span className="text-accent-color">Projects</span></h2>
          </div>
          <div className="col-lg-6 text-lg-end">
            <Link to="/portfolio" className="btn btn-outline-dark rounded-pill px-4 py-2 mt-3">
              View All Works <FiArrowRight className="ms-2" />
            </Link>
          </div>
        </div>

        {/* Grid */}
        <div className="row g-4">
          {featuredProjects.map((project) => (
            <div className="col-md-6 col-lg-6" key={project.id}>
              <div className="portfolio-item position-relative overflow-hidden rounded-4 shadow-sm">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="img-fluid w-100 project-img" 
                />
                
                {/* Overlay on Hover */}
                <div className="portfolio-overlay d-flex flex-column justify-content-end p-4">
                  <div className="overlay-content transform-up">
                    <span className="badge bg-accent-custom mb-2">{project.category}</span>
                    <h3 className="text-white fw-bold mb-3">{project.title}</h3>
                    <Link 
                      to={`/portfolio/${project.slug}`} 
                      className="btn btn-light btn-sm rounded-circle p-3 shadow"
                    >
                      <FiPlus size={24} className="text-primary-color" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PortfolioPreview;