import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCheckCircle, FiSend } from 'react-icons/fi';
// Import your JSON data
import servicesList from '../../data/services.json'; 


const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  // Find the specific service data based on the URL slug
  const service = servicesList.find((item) => item.slug === slug);

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // If service doesn't exist, redirect or show error
  if (!service) {
    return (
      <div className="container section-padding text-center">
        <h2 className="display-4 fw-bold">Service Not Found</h2>
        <Link to="/" className="btn-custom btn-primary-custom mt-4">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="service-detail-wrapper bg-light min-vh-100">
      {/* Spacer for Fixed Header */}
      <div className="header-spacer" style={{ height: '100px' }}></div>

      <div className="container py-5">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="btn btn-link text-primary-color p-0 mb-4 text-decoration-none d-flex align-items-center fw-bold"
        >
          <FiArrowLeft className="me-2" /> BACK
        </button>

        <div className="row g-5">
          {/* Left Side: Content */}
          <div className="col-lg-7 order-2 order-lg-1">
            <h6 className="text-accent-color fw-bold text-uppercase ls-2 mb-3">Service Details</h6>
            <h1 className="display-4 fw-bold text-dark mb-4">{service.title}</h1>
            
            <p className="lead text-muted mb-4" style={{ lineHeight: '1.8' }}>
              {service.full_description}
            </p>

            <h4 className="fw-bold mb-4 mt-5">What's Included:</h4>
            <div className="row g-3">
              {service.features.map((feature, index) => (
                <div className="col-md-6" key={index}>
                  <div className="d-flex align-items-center p-3 bg-white rounded-3 shadow-sm">
                    <FiCheckCircle className="text-primary-color me-3 fs-4" />
                    <span className="fw-medium">{feature}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 d-flex gap-3 flex-wrap">
              <Link to="/contact" className="btn-custom btn-primary-custom px-5 py-3 d-flex align-items-center gap-2">
                Get a Quote <FiSend />
              </Link>
            </div>
          </div>

          {/* Right Side: Image & Stats */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="sticky-top" style={{ top: '120px', zIndex: '1' }}>
              <div className="detail-img-container shadow-lg rounded-4 overflow-hidden mb-4">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="img-fluid w-100"
                  style={{ minHeight: '400px', objectFit: 'cover' }}
                />
              </div>
              
              {/* Trust Card */}
              <div className="bg-primary-color text-white p-4 rounded-4 shadow">
                <h5 className="fw-bold mb-2">Why Choose This Service?</h5>
                <p className="small opacity-75 mb-0 text-black">
                  Every project is handled with 100% dedication to ensure your brand stands out in the competitive market.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;