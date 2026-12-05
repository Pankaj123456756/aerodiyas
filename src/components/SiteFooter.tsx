import { products, productCategoryName, productOrder } from '../data/products';

const standardsReferences = [
  { label: 'IEC', logo: '/images/iec-logo.svg' },
  { label: 'ICAO', logo: '/images/icao-logo.svg' },
  { label: 'FAA', logo: '/images/faa-logo.svg' },
  { label: 'DGCA / AAI', logo: '/images/dgca-aai-logo.svg' }
];

function ContactIcon({ type }: { type: 'location' | 'email' | 'phone' | 'hours' | 'support' }) {
  const paths = {
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M7 3h3l2 5-2 1.5a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 5c0-1.1.9-2 2-2Z" />,
    hours: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    support: <><path d="M3 13v-2a9 9 0 0 1 18 0v2" /><path d="M3 12h4v7H5a2 2 0 0 1-2-2v-3Zm18 0h-4v7h2a2 2 0 0 0 2-2v-3Z" /><path d="M17 19a5 5 0 0 1-5 2" /></>
  };

  return (
    <svg className="footer-contact-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      {paths[type]}
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-column footer-company">
          <a className="brand brand-footer" href="index.html" aria-label="AeroDiyas home">
            <img className="brand-logo" src="/images/aerodiyas-red-logo-branding.png" alt="AeroDiyas Private Limited" />
          </a>
          <p className="footer-tagline">
            Product information for selected elevated LED lights documented in AeroDiyas brochures.
          </p>
          <div className="footer-reference-block">
            <h3>Standards References</h3>
            <div className="certification-list">
              {standardsReferences.map((reference) => (
                <span key={reference.label}>
                  <img src={reference.logo} alt={reference.label} />
                </span>
              ))}
            </div>
            <p className="footer-certification-note">
              References vary by product; see the applicable datasheet.
            </p>
          </div>
        </div>

        <nav className="footer-column footer-quick-links" aria-label="Quick links">
          <h3>Quick Links</h3>
          <a href="index.html">Home</a>
          <a href="about-us.html">About Us</a>
          <a href="products.html">Products</a>
          <a href="solutions.html">Solutions</a>
          <a href="services.html">Services</a>
          <a href="certifications.html">Standards References</a>
          <a href="contact-us.html">Contact Us</a>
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
            <a
              className="footer-contact-row footer-map-link"
              href="https://www.google.com/maps/search/?api=1&query=Opposite+66+KV+Substation,+Airport+Road,+Rajasansi,+Amritsar-143101"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open AeroDiyas Private Limited address in Google Maps"
            >
              <ContactIcon type="location" />
              <span className="footer-contact-details">
                <strong>Registered Office</strong>
                <span>
                  Opposite 66 KV Substation,
                  <br />
                  Airport Road, Rajasansi, Amritsar-143101
                </span>
                <span>View on Google Maps ↗</span>
              </span>
            </a>
          </address>
          <div className="footer-contact-row">
            <ContactIcon type="email" />
            <span className="footer-contact-emails">
              <a href="mailto:info@aerodiyas.com">info@aerodiyas.com</a>
              <a href="mailto:aerodiyas@gmail.com">aerodiyas@gmail.com</a>
            </span>
          </div>
          <a className="footer-contact-row" href="tel:+917790000123">
            <ContactIcon type="phone" />
            <span>+91-7790000123</span>
          </a>
          <p className="footer-contact-row">
            <ContactIcon type="support" />
            <span>
              <strong>AeroDiyas Support Team</strong>
              <br />
              24/7 Support
            </span>
          </p>
          <p className="footer-contact-row">
            <ContactIcon type="hours" />
            <span>
              <strong>Business Hours</strong>
              <br />
              Monday-Saturday: 9:30 AM-6:00 PM
              <br />
              Sunday: Closed
            </span>
          </p>
        </div>
      </div>
      <div className="copyright-row">
        <span>Copyright © 2026 AeroDiyas Private Limited. All rights reserved.</span>
        <a href="#root">Back to top ↑</a>
      </div>
    </footer>
  );
}
