import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div>
        <Link to="/" className="footer-brand">HomelyHub</Link>
        <p>Comfortable stays, thoughtfully selected.</p>
      </div>
      <nav aria-label="Footer navigation">
        <Link to="/">Explore stays</Link>
        <Link to="/accomodation">List your property</Link>
        <Link to="/profile">My account</Link>
      </nav>
      <p className="footer-copy">© {new Date().getFullYear()} HomelyHub</p>
    </footer>
  )
}

export default Footer
