import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiGrid, FiLayers, FiPenTool, FiSmartphone, FiPackage } from 'react-icons/fi';
import portfolioData from '../../data/portfolio.json';
import '../../styles/Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState([]);

  // Category list for filter buttons
  const categories = [
    { name: 'All', icon: <FiGrid /> },
    { name: 'Branding', icon: <FiLayers /> },
    { name: 'Logo Design', icon: <FiPenTool /> },
    { name: 'UI/UX Design', icon: <FiSmartphone /> },
    { name: 'Packaging', icon: <FiPackage /> }
  ];

  useEffect(() => {
   
    if (filter === 'All') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProjects(portfolioData);
    } else {
      const filtered = portfolioData.filter(item => item.category === filter);
      setProjects(filtered);
    }
  }, [filter]);

  return (
    <main className="portfolio-page">
      {/* Header Section */}
      <section className="portfolio-hero bg-light section-padding">
        <div className="container mt-5">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h6 className="text-primary-color fw-bold text-uppercase ls-3 mb-3">Portfolio</h6>
              <h1 className="display-4 fw-bold mb-4">Showcasing My <span className="text-accent-color">Creative Journey</span></h1>
              <p className="lead text-muted">
                Explore a collection of my best work, ranging from brand identities to digital experiences. 
                Each project is a blend of strategy and visual storytelling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Gallery Section */}
      <section className="section-padding bg-white">
        <div className="container">
          
          {/* Filter Buttons */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((cat, index) => (
              <button
                key={index}
                onClick={() => setFilter(cat.name)}
                className={`btn-filter d-flex align-items-center gap-2 ${filter === cat.name ? 'active' : ''}`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="row g-4">
            {projects.length > 0 ? (
              projects.map((project) => (
                <div className="col-md-6 col-lg-4" key={project.id}>
                  <div className="portfolio-card position-relative overflow-hidden rounded-4">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="img-fluid w-100 project-thumbnail" 
                    />
                    
                    <div className="portfolio-hover-content">
                      <div className="p-4 w-100">
                        <span className="badge bg-primary-color mb-2">{project.category}</span>
                        <h4 className="text-white fw-bold mb-3">{project.title}</h4>
                        <Link 
                          to={`/portfolio/${project.slug}`} 
                          className="btn btn-light rounded-circle p-3 shadow-lg view-btn"
                        >
                          <FiPlus size={24} className="text-primary-color" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <h3 className="text-muted">No projects found in this category.</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-5 bg-dark text-white text-center">
        <div className="container">
          <h2 className="fw-bold mb-4 text-white">Have a project in mind?</h2>
          <Link to="/contact" className="btn-custom btn-primary-custom px-5">Let's Work Together</Link>
        </div>
      </section> */}
    </main>
  );
};

export default Portfolio;