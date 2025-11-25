import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../../utils/auth';
import { useCart } from '../../context/CartContext.jsx';
import styles from './Navbar.module.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const { cartCount } = useCart();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check authentication status
  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);
  }, []);

  // Listen for storage changes (when user logs in/out in another tab)
  useEffect(() => {
    const handleStorageChange = () => {
      const user = getCurrentUser();
      setCurrentUser(user);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link to="/">
            <img src="/LogoTitle.jpg" alt="Boat Lifestyle" className={styles.logoImage} />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
          <li>
            <Link to="/" className={styles.navLink}>Home</Link>
          </li>
          <li>
            <Link to="/products" className={styles.navLink}>Products</Link>
          </li>
          <li>
            <Link to="/about" className={styles.navLink}>About</Link>
          </li>
          <li>
            <Link to="/contact" className={styles.navLink}>Contact</Link>
          </li>
        </ul>

        {/* Right Side Icons */}
        <div className={styles.rightSection}>
          <button className={styles.iconButton} aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
          <Link to="/cart" className={styles.iconButton} aria-label="Cart" title="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </Link>
          {currentUser ? (
            <div className={styles.userMenu}>
              <div className={styles.userInfo}>
                <span className={styles.userName}>Hi, {currentUser.name}</span>
              </div>
              <button 
                className={styles.iconButton} 
                onClick={handleLogout}
                aria-label="Logout"
                title="Logout"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            </div>
          ) : (
            <Link to="/signin" className={styles.iconButton} aria-label="Sign In" title="Sign In">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </Link>
          )}
          
          {/* Mobile Menu Toggle */}
          <button 
            className={styles.mobileMenuButton}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`${styles.hamburger} ${isMenuOpen ? styles.hamburgerOpen : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className={styles.mobileMenuOverlay} onClick={toggleMenu}>
          <div className={styles.mobileMenu} onClick={(e) => e.stopPropagation()}>
            <Link to="/" className={styles.mobileNavLink} onClick={toggleMenu}>Home</Link>
            <Link to="/products" className={styles.mobileNavLink} onClick={toggleMenu}>Products</Link>
            <Link to="/cart" className={styles.mobileNavLink} onClick={toggleMenu}>
              Cart {cartCount > 0 && <span>({cartCount})</span>}
            </Link>
            <Link to="/about" className={styles.mobileNavLink} onClick={toggleMenu}>About</Link>
            <Link to="/contact" className={styles.mobileNavLink} onClick={toggleMenu}>Contact</Link>
            {currentUser ? (
              <>
                <div className={styles.mobileUserInfo}>
                  <span>Signed in as {currentUser.name}</span>
                </div>
                <button className={styles.mobileLogoutBtn} onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <Link to="/signin" className={styles.mobileNavLink} onClick={toggleMenu}>Sign In</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

