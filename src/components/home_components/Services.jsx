
import { Link } from 'react-router-dom';
import { FiLayers, FiPenTool, FiSmartphone, FiPackage } from 'react-icons/fi';
// JSON ডেটা ইম্পোর্ট (নাম পরিবর্তন করে servicesList রাখা হয়েছে)
import servicesList from '../../data/services.json'; 

const Services = () => {
  // JSON এ আইকন সরাসরি স্টোর করা যায় না, তাই টাইটেল অনুযায়ী আইকন ম্যাপ করার একটি অবজেক্ট
  const iconMap = {
    "Logo Design": <FiPenTool />,
    "Brand Identity": <FiLayers />,
    "UI/UX Design": <FiSmartphone />,
    "Packaging Design": <FiPackage />
  };

  return (
    <section className="services-section section-padding bg-light">
      <div className="container">
        
        {/* Section Header */}
        <div className="row mb-5 align-items-end">
          <div className="col-lg-6">
            <h6 className="text-primary-color fw-bold text-uppercase ls-2 mb-2">What I Offer</h6>
            <h2 className="display-5 fw-bold text-dark">My Creative <span className="text-accent-color">Services</span></h2>
          </div>
          <div className="col-lg-5 offset-lg-1">
            <p className="lead text-muted mb-0">
              I provide high-end design solutions to help your business communicate visually and connect with your audience.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="row g-4">
          {servicesList.map((service) => (
            <div className="col-md-6 col-lg-3" key={service.id}>
              <div className="card h-100 border-0 shadow-sm p-4 service-card custom-card">
                <div className="card-body p-0">
                  {/* Icon rendering from map */}
                  <div className="service-icon mb-4 d-inline-block p-3 rounded-3 bg-white shadow-sm">
                    {iconMap[service.title] || <FiLayers />}
                  </div>
                  
                  <h4 className="card-title fw-bold mb-3">{service.title}</h4>
                  
                  {/* JSON থেকে short_desc ব্যবহার করা হচ্ছে */}
                  <p className="card-text text-muted mb-4">{service.short_desc}</p>
                  
                  {/* Dynamic Link using slug from JSON */}
                  <Link 
                    to={`/service/${service.slug}`} 
                    className="stretched-link text-decoration-none fw-bold text-primary-color"
                  >
                    Learn More <i className="ms-1">→</i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;