import { useEffect } from 'react';
import { FiTarget, FiCommand, FiAward, FiCoffee, FiUsers } from 'react-icons/fi';
import aboutMain from '../../assets/mypic.jpg'; // Your professional photo
import '../../styles/About.css';

const About = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { id: 1, icon: <FiAward />, count: "05+", label: "Design Awards" },
    { id: 2, icon: <FiUsers />, count: "120+", label: "Happy Clients" },
    { id: 3, icon: <FiCommand />, count: "350+", label: "Projects Done" },
    { id: 4, icon: <FiCoffee />, count: "1.2k", label: "Cups of Coffee" },
  ];

  return (
    <main className="about-page-wrapper">
      {/* Page Header */}
      <section className="about-hero bg-dark text-white text-center d-flex align-items-center">
        <div className="container mt-5">
          <h6 className="text-primary-color fw-bold text-uppercase ls-3 mb-3">Get To Know Me</h6>
          <h1 className="display-3 fw-bold mb-0">My Story & <span className="text-accent-color">Process</span></h1>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="about-image-stack position-relative">
                <img src={aboutMain} alt="Professional Designer" className="img-fluid rounded-4 shadow-lg z-index-2" />
                <div className="experience-badge-large bg-primary-color text-white p-4 rounded-4 shadow">
                  <h2 className="fw-bold mb-0">03+</h2>
                  <p className="small mb-0 text-uppercase">Years Of Magic</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4">Crafting Visuals That <br/><span className="text-primary-color">Speak Louder</span> Than Words</h2>
              <p className="text-muted mb-4">
                I started my journey as a graphic designer with a simple belief: every brand has a soul, and it's my job to make that soul visible. Over the last 3 years, I've transitioned from a freelancer to a strategic design partner for startups and established businesses alike.
              </p>
              <p className="text-muted mb-5">
                My design philosophy is rooted in <strong>Minimalism</strong> and <strong>Functionality</strong>. I don't just create pretty pictures; I build visual systems that solve problems and drive growth. Whether it's a logo that becomes an icon or a UI that feels like second nature, I focus on the details that matter.
              </p>

              <div className="row g-4">
                <div className="col-sm-6">
                  <div className="d-flex align-items-center mb-2">
                    <FiTarget className="text-accent-color me-2 fs-4" />
                    <h5 className="fw-bold m-0">My Mission</h5>
                  </div>
                  <p className="small text-muted">To empower brands with design that creates emotional connections.</p>
                </div>
                <div className="col-sm-6">
                  <div className="d-flex align-items-center mb-2">
                    <FiCommand className="text-accent-color me-2 fs-4" />
                    <h5 className="fw-bold m-0">My Vision</h5>
                  </div>
                  <p className="small text-muted">Setting new standards in visual communication and digital storytelling.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5 bg-light border-top border-bottom">
        <div className="container">
          <div className="row g-4 text-center">
            {stats.map(stat => (
              <div className="col-6 col-lg-3" key={stat.id}>
                <div className="p-3">
                  <div className="text-primary-color fs-2 mb-2">{stat.icon}</div>
                  <h2 className="fw-bold mb-0">{stat.count}</h2>
                  <p className="text-muted text-uppercase small ls-2">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-lg-6 mx-auto">
              <h2 className="fw-bold">My Creative <span className="text-accent-color">Toolbox</span></h2>
              <p className="text-muted">The technologies and tools I use to bring your vision to life.</p>
            </div>
          </div>
          <div className="row g-4 justify-content-center">
            {['Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'After Effects', 'InDesign', 'Blender'].map((skill, i) => (
              <div className="col-md-4 col-6 col-lg-2 text-center" key={i}>
                <div className="skill-card p-4 rounded-4 shadow-sm h-100">
                  <p className="fw-bold m-0 text-dark">{skill}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;