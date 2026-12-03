import { products, productCategoryName, productOrder } from '../data/products';

const standardsReferences = ['IEC', 'ICAO', 'FAA', 'DGCA / AAI'];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-column footer-company">
          <a className="brand brand-footer" href="index.html" aria-label="AeroDiyas home">
            <span className="brand-mark" aria-hidden="true">
              <span className="pin pin-a" />
              <span className="pin pin-b" />
              <span className="pin pin-c" />
            </span>
            <span className="brand-name">
              Aero<span>Diyas</span>
            </span>
          </a>
          <p className="footer-tagline">
            Product information for selected elevated LED lights documented in AeroDiyas brochures.
          </p>
          <div className="footer-reference-block">
            <h3>Standards References</h3>
            <div className="certification-list">
              {standardsReferences.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <p className="footer-certification-note">
              References vary by product; see the applicable datasheet.
            </p>
          </div>
        </div>

        <nav className="footer-column" aria-label="Quick links">
          <h3>Quick Links</h3>
          <a href="index.html">Home</a>
          <a href="about-us.html">About Us</a>
          <a href="products.html">Products</a>
          <a href="solutions.html">Solutions</a>
          <a href="services.html">Services</a>
          <a href="certifications.html">Standards References</a>
          <a href="contact-us.html">Contact Us</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
        </nav>

        <nav className="footer-column footer-products" aria-label="Products">
          <h3>{productCategoryName}</h3>
          {productOrder.map((id) => (
            <a href={products[id].page} key={id}>
              {products[id].catalogueLabel}
            </a>
          ))}
          <a className="footer-product-more" href="products.html">
            Browse listed products <span aria-hidden="true">→</span>
          </a>
        </nav>

        <div className="footer-column footer-contact">
          <h3>Contact Us</h3>
          <p>
            <strong>AeroDiyas Private Limited</strong>
          </p>
          <address>
            Opposite 66 KV Substation, Airport Road,
            <br />
            Rajasansi, Amritsar – 143101
          </address>
          <a href="mailto:info@aerodiyas.com">info@aerodiyas.com</a>
          <a href="mailto:aerodiyas@gmail.com">aerodiyas@gmail.com</a>
          <a href="tel:+917790000123">+91-7790000123</a>
        </div>
      </div>
      <div className="copyright-row">
        <span>Copyright © 2026 AeroDiyas Private Limited. All rights reserved.</span>
        <span>Airfield Lighting Solutions</span>
        <a href="#root">Back to top ↑</a>
      </div>
    </footer>
  );
}
