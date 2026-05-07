
import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import '../style/Navbar.css'; 

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Nouveautés', 'Boucles d\'oreilles', 'Colliers', 'Bracelets', 'Sacs'];

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          {/* Menu mobile toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Menu desktop (gauche) */}
          <ul className="nav-menu-left">
            {menuItems.slice(0, 2).map((item, index) => (
              <li key={index}>
                <a href="/">{item}</a>
              </li>
            ))}
          </ul>

          {/* Logo centré */}
          <div className="logo">
            
            <img src="img/logo blanc.png" alt="" />
            {/* <h1>Simabe Fashion Store</h1> */}
          </div>

          {/* Menu desktop (droite) */}
          <ul className="nav-menu-right">
            {menuItems.slice(2).map((item, index) => (
              <li key={index}>
                <a href="/">{item}</a>
              </li>
            ))}
          </ul>

          {/* Icônes droite */}
          <div className="nav-icons">
            <button 
              className="search-toggle"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={20} />
            </button>
            <button className="cart-btn">
              <ShoppingBag size={20} />
              <span className="cart-count">0</span>
            </button>
          </div>
        </div>

        {/* Barre de recherche expandable */}
        <div className={`search-bar ${isSearchOpen ? 'open' : ''}`}>
          <div className="search-container">
            <input 
              type="text" 
              placeholder="Rechercher un produit..."
              className="search-input"
              autoFocus={isSearchOpen}
            />
            <button className="search-submit">
              <Search size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Menu mobile overlay */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul>
          {menuItems.map((item, index) => (
            <li key={index}>
              <a href="/" onClick={() => setIsMobileMenuOpen(false)}>{item}</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;