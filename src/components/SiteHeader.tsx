import { useEffect, useRef, useState } from 'react';
import { products, productCategoryName, productOrder } from '../data/products';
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
  const [productsOpen, setProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isProductPage = productLinks.some((link) => link.href === currentPage);

  useEffect(() => {
    const updateHeader = () => {
      document.querySelector('.site-header')?.classList.toggle('scrolled', window.scrollY > 30);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Node && !dropdownRef.current?.contains(target)) {
        setProductsOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProductsOpen(false);
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener('click', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('click', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setProductsOpen(false);
  };

  return (
    <header className="site-header">
      <div className="utility-bar">
        <span className="utility-company">AeroDiyas Private Limited</span>
        <div className="utility-right">
          <div className="utility-contact">
            <a href="mailto:info@aerodiyas.com">Email: info@aerodiyas.com</a>
            <a href="tel:+917790000123">Call: +91-7790000123</a>
          </div>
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
          <img className="brand-logo" src="/images/aerodiyas-logo.svg" alt="AeroDiyas" />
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

          <div className={`nav-dropdown${productsOpen ? ' open' : ''}`} ref={dropdownRef}>
            <a
              className={`nav-link nav-products-link nav-dropdown-link${isProductPage || currentPage === 'products.html' ? ' active' : ''}`}
              href="products.html"
              aria-current={currentPage === 'products.html' ? 'page' : undefined}
              onClick={closeMenu}
            >
              Products
            </a>
            <button
              className={`nav-dropdown-toggle${isProductPage || currentPage === 'products.html' ? ' active' : ''}`}
              type="button"
              aria-label={productsOpen ? 'Close product category menu' : 'Open product category menu'}
              aria-controls="products-menu"
              aria-expanded={productsOpen}
              onClick={() => setProductsOpen((open) => !open)}
            >
              <span aria-hidden="true">⌄</span>
            </button>
            <div className="nav-dropdown-menu" id="products-menu">
              <div className="nav-dropdown-category">
                <p>{productCategoryName}</p>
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
          </div>

          {navigationLinks.slice(2).map((link) => (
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
        </nav>

        <SiteSearch
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onToggle={() => {
            setSearchOpen((open) => !open);
            setMenuOpen(false);
            setProductsOpen(false);
          }}
        />

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((open) => !open);
            setProductsOpen(false);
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
