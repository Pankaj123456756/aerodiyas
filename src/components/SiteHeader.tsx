import { useEffect, useState } from 'react';
import { products, productOrder } from '../data/products';
import { SiteSearch } from './SiteSearch';

const productLinks = productOrder.map((id) => ({
  href: products[id].page,
  label: products[id].catalogueLabel
}));

const navigationLinks = [
  { href: 'index.html', label: 'Home' },
  { href: 'about-us.html', label: 'About Us' },
  { href: 'services.html', label: 'Services' },
  { href: 'contact-us.html', label: 'Contact Us' }
];

interface SiteHeaderProps {
  currentPage: string;
}

export function SiteHeader({ currentPage }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isProductPage = productOrder.some((id) => products[id].page === currentPage);

  useEffect(() => {
    const updateHeader = () => {
      document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 30);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setProductsMenuOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setProductsMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="utility-right">
          <div className="utility-actions" aria-label="Utility navigation">
            <label className="language-select">
              <span className="visually-hidden">Language</span>
              <select
                aria-label="Select language"
                defaultValue="en"
                onChange={(event) => {
                  window.location.assign(event.target.value === 'hi' ? 'language.html?lang=hi' : 'language.html');
                }}
              >
                <option value="en">English</option>
                <option value="hi">Hindi</option>
              </select>
            </label>
            <a href="client-resources.html">Client Resources</a>
            <a href="services.html">Support</a>
            <a className="utility-login" href="login.html">Login</a>
          </div>
        </div>
      </div>

      <div className="header-main">
        <a className="brand" href="index.html" aria-label="AeroDiyas home">
          <img className="brand-logo" src="/images/aerodiyas-red-logo-branding.png" alt="AeroDiyas Private Limited" />
        </a>

        <nav className={`nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          {navigationLinks.slice(0, 2).map((link) => (
            <a
              className={`nav-link${currentPage === link.href ? ' active' : ''}`}
              href={link.href}
              aria-current={currentPage === link.href ? 'page' : undefined}
              key={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <div className={`nav-dropdown${productsMenuOpen ? ' open' : ''}`}>
            <a
              className={`nav-link nav-products-link nav-dropdown-link${isProductPage || currentPage === 'products.html' ? ' active' : ''}`}
              href="products.html"
              aria-current={currentPage === 'products.html' ? 'page' : undefined}
              aria-expanded={productsMenuOpen}
              aria-controls="products-menu"
              onClick={(event) => {
                if (window.matchMedia('(max-width: 980px)').matches) {
                  event.preventDefault();
                  setProductsMenuOpen((open) => !open);
                  return;
                }
                closeMenu();
              }}
            >
              Products
            </a>
            <div className="nav-dropdown-menu" id="products-menu">
              {productLinks.map((link) => (
                <a
                  className={currentPage === link.href ? 'active' : undefined}
                  href={link.href}
                  aria-current={currentPage === link.href ? 'page' : undefined}
                  key={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {navigationLinks.slice(2, 3).map((link) => (
            <a
              className={`nav-link${currentPage === link.href ? ' active' : ''}`}
              href={link.href}
              aria-current={currentPage === link.href ? 'page' : undefined}
              key={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            className="header-cta"
            href="contact-us.html"
            aria-current={currentPage === 'contact-us.html' ? 'page' : undefined}
            onClick={closeMenu}
          >
            Contact Us
          </a>
        </nav>

        <SiteSearch
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onToggle={() => {
            setSearchOpen((open) => !open);
            setMenuOpen(false);
          }}
        />

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((open) => !open);
            setProductsMenuOpen(false);
            setSearchOpen(false);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
