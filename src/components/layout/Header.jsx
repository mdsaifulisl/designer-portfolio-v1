import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiMenuAlt3, HiX } from 'react-icons/hi'; // আধুনিক আইকন সেট
import '../../styles/Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // স্ক্রল করলে ব্যাকগ্রাউন্ড চেঞ্জ করার লজিক
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // মোবাইল মেনু বন্ধ করার ফাংশন
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`custom-header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="nav-container">
        {/* লোগো - আপনার ভেরিয়েবল ব্যবহার করে */}
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          DESIGN<span>ER.</span>
        </Link>

        {/* ডেক্সটপ মেনু */}
        <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/portfolio" className="nav-link" onClick={closeMenu}>Portfolio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link" onClick={closeMenu}>About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/blog" className="nav-link" onClick={closeMenu}>Blog</NavLink>
            </li>
            <li className="nav-item ms-lg-3">
              <Link to="/contact" className="btn-custom btn-primary-custom" onClick={closeMenu}>
                Hire Me
              </Link>
            </li>
          </ul>
        </nav>

        {/* মোবাইল মেনু টগল আইকন */}
        <div className="mobile-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </div>
      </div>
    </header>
  );
};

export default Header;