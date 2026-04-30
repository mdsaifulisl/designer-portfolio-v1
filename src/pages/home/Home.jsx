import "../../styles/Home.css";

// components
import Hero from "../../components/home_components/Hero";
import Services from "../../components/home_components/Services";
import PortfolioPreview from "../../components/home_components/PortfolioPreview";
import AboutShort from "../../components/home_components/AboutShort";
import Testimonials from "../../components/home_components/Testimonials";
const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <AboutShort />
      <PortfolioPreview />
      <Services />
      <Testimonials />
    </div>
  );
};

export default Home;

/*

Featured Work / Portfolio Preview
About Short Summary
Client Reviews / Testimonials
Contact Section / Footer



*/
