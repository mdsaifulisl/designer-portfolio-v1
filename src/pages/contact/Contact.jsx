
import { FiMail, FiPhone, FiMapPin, FiSend, FiClock } from 'react-icons/fi';
import '../../styles/Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for form submission (e.g., EmailJS or a backend API)
    alert("Thank you! Your message has been sent.");
  };

  return (
    <main className="contact-page overflow-hidden">
      {/* Hero Header */}
      <section className="contact-hero bg-dark text-white text-center d-flex align-items-center">
        <div className="container mt-5">
          <h6 className="text-primary-color fw-bold text-uppercase ls-3 mb-3">Get In Touch</h6>
          <h1 className="display-3 fw-bold mb-0">Let's Work <span className="text-accent-color">Together</span></h1>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-5">
            
            {/* Left: Contact Info */}
            <div className="col-lg-4">
              <div className="contact-info-wrapper">
                <h2 className="fw-bold mb-4">Contact Information</h2>
                <p className="text-muted mb-5">
                  Have a specific inquiry or just want to say hi? Fill out the form or reach out via the details below.
                </p>

                <div className="contact-item d-flex align-items-start mb-4">
                  <div className="contact-icon-box me-3">
                    <FiMail />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Email Me</h6>
                    <p className="text-muted mb-0">hello@yourdomain.com</p>
                  </div>
                </div>

                <div className="contact-item d-flex align-items-start mb-4">
                  <div className="contact-icon-box me-3">
                    <FiPhone />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Call Me</h6>
                    <p className="text-muted mb-0">+880 123 456 789</p>
                  </div>
                </div>

                <div className="contact-item d-flex align-items-start mb-4">
                  <div className="contact-icon-box me-3">
                    <FiMapPin />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Location</h6>
                    <p className="text-muted mb-0">Dhaka, Bangladesh</p>
                  </div>
                </div>

                <div className="contact-item d-flex align-items-start">
                  <div className="contact-icon-box me-3">
                    <FiClock />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">Working Hours</h6>
                    <p className="text-muted mb-0">Mon - Fri: 9AM - 6PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="col-lg-8">
              <div className="contact-form-card p-4 p-md-5 rounded-4 shadow-sm bg-light">
                <form onSubmit={handleSubmit}>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label fw-bold small text-uppercase">Full Name</label>
                      <input type="text" className="form-control custom-input" placeholder="John Doe" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold small text-uppercase">Email Address</label>
                      <input type="email" className="form-control custom-input" placeholder="john@example.com" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold small text-uppercase">Phone Number</label>
                      <input type="number" className="form-control custom-input" placeholder="+880 123 456 789" required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold small text-uppercase">Subject</label>
                      <input type="text" className="form-control custom-input" placeholder="Project Inquiry" />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold small text-uppercase">Your Message</label>
                      <textarea className="form-control custom-input" rows="5" placeholder="Tell me about your project..." required></textarea>
                    </div>
                    <div className="col-12 mt-4">
                      <button type="submit" className="btn-custom btn-primary-custom w-100 py-3 d-flex align-items-center justify-content-center gap-2">
                        Send Message <FiSend />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section (Optional Placeholder) */}
      <section className="map-section">
        <iframe 
          title="location-map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233667.8223908687!2d90.279237108156!3d23.780887457444154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1715000000000!5m2!1sen!2sbd" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
      </section>
    </main>
  );
};

export default Contact;