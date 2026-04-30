// hooks
import { Routes, Route } from "react-router-dom"

// layout components
import Header from './components/layout/Header'
import Footer from "./components/layout/Footer"
import ScrollTop from "./components/common/ScrollTop"

// pages
import Home from './pages/home/Home'
import ServiceDetail from './pages/Detail/ServiceDetail'
import About from "./pages/about/About"
import Portfolio from "./pages/portfolio/Portfolio"
import Contact from "./pages/contact/Contact"
// import Portfolio from './pages/portfolio/Portfolio'
// import About from './pages/about/About'
// import Contact from './pages/contact/Contact'

function App() {
  return (
    <>
      
      <Header />
      <div style={{paddingTop: "82px"}}></div>

      <ScrollTop />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service/:slug" element={<ServiceDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* 404 Page (Optional) */}
          <Route path="*" element={
            <div className="container section-padding text-center">
              <h1>404</h1>
              <p>Page Not Found</p>
            </div>
          } />
        </Routes>
      </main>

      <Footer />

      {/* Footer এখানে অ্যাড হবে */}
    </>
  )
}

export default App
