"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="glass" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '1rem 0' }}>
      <div className="container nav-container">
        <Link href="/" className="nav-logo">
          MLY
        </Link>
        
        {/* Mobile Menu Button */}
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          <span className="bar" style={isOpen ? { transform: 'rotate(45deg) translate(5px, 6px)' } : {}}></span>
          <span className="bar" style={isOpen ? { opacity: 0 } : {}}></span>
          <span className="bar" style={isOpen ? { transform: 'rotate(-45deg) translate(5px, -6px)' } : {}}></span>
        </button>

        {/* Navigation Links */}
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li><a href="#about" className="nav-link" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#skills" className="nav-link" onClick={() => setIsOpen(false)}>Skills</a></li>
          <li><a href="#projects" className="nav-link" onClick={() => setIsOpen(false)}>Projects</a></li>
          <li><a href="#contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
