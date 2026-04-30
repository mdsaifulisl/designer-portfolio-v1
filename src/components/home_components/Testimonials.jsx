/* eslint-disable no-unused-vars */

import { FiStar } from 'react-icons/fi';
import { FaQuoteRight } from 'react-icons/fa'; // Switched for better compatibility
import testimonialData from '../../data/testimonials.json';


const Testimonials = () => {
  return (
    <section className="testimonials-section section-padding bg-white">
      <div className="container">
        
        <div className="text-center mb-5">
          <h6 className="text-primary-color fw-bold text-uppercase ls-2 mb-2">Testimonials</h6>
          <h2 className="display-5 fw-bold text-dark">What My <span className="text-accent-color">Clients Say</span></h2>
          <div className="mx-auto mt-3" style={{ width: '60px', height: '4px', backgroundColor: 'var(--primary-color)' }}></div>
        </div>

        <div className="row g-4">
          {testimonialData.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>
              <div className="testimonial-card p-4 rounded-4 shadow-sm h-100 position-relative bg-light">
                <div className="quote-icon position-absolute top-0 end-0 m-4 opacity-10">
                  <FaQuoteRight size="{40}"/>
                </div>
                
                <div className="stars mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <FiStar key="{i}" className="fill-warning me-1"/>
                  ))}
                </div>

                <p className="testimonial-text text-muted fst-italic mb-4">
                  "{item.comment}"
                </p>

                <div className="client-info d-flex align-items-center">
                  <img 
                    src={item.avatar} 
                    alt={item.name} 
                    className="rounded-circle me-3 border border-2 border-white shadow-sm"
                    style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold m-0 text-dark">{item.name}</h6>
                    <small className="text-primary-color">{item.position}</small>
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

export default Testimonials;