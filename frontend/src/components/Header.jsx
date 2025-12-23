import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './AppIcon';
import Button from './ui/Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/homepage', label: 'Home' },
    { path: '/code-sandbox', label: 'Code Sandbox' },
    { path: '/memory-analytics-hub', label: 'Memory Analytics' },
    { path: '/community-hub', label: 'Community' },
    { path: '/performance-observatory', label: 'Performance' }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link to="/homepage" className="header-logo">
            <div className="header-logo-icon">
              <Icon name="Code2" size={24} color="var(--color-primary)" />
            </div>
            <span className="header-logo-text">CodeForge ACM</span>
          </Link>

          <nav className="header-nav">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`header-nav-link ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                {item?.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Button
              variant="outline"
              size="sm"
              className="hidden lg:flex"
              iconName="LogIn"
              iconPosition="left"
            >
              Sign In
            </Button>
            <Button
              variant="default"
              size="sm"
              className="hidden lg:flex cta-button-primary"
              iconName="Rocket"
              iconPosition="left"
            >
              Launch Sandbox
            </Button>
            <button
              onClick={toggleMobileMenu}
              className="header-mobile-toggle"
              aria-label="Toggle mobile menu"
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
            </button>
          </div>
        </div>
      </header>
      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <Link to="/homepage" className="header-logo" onClick={toggleMobileMenu}>
              <div className="header-logo-icon">
                <Icon name="Code2" size={24} color="var(--color-primary)" />
              </div>
              <span className="header-logo-text">CodeForge ACM</span>
            </Link>
            <button
              onClick={toggleMobileMenu}
              className="mobile-menu-close"
              aria-label="Close mobile menu"
            >
              <Icon name="X" size={24} />
            </button>
          </div>

          <nav className="mobile-menu-nav">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`mobile-menu-link ${isActivePath(item?.path) ? 'active' : ''}`}
                onClick={toggleMobileMenu}
              >
                {item?.label}
              </Link>
            ))}
            <Link
              to="/system-status-center"
              className={`mobile-menu-link ${isActivePath('/system-status-center') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              System Status
            </Link>
          </nav>

          <div className="flex flex-col gap-3 p-6 border-t border-border/20">
            <Button
              variant="outline"
              fullWidth
              iconName="LogIn"
              iconPosition="left"
              onClick={toggleMobileMenu}
            >
              Sign In
            </Button>
            <Button
              variant="default"
              fullWidth
              className="cta-button-primary"
              iconName="Rocket"
              iconPosition="left"
              onClick={toggleMobileMenu}
            >
              Launch Sandbox
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;