import './style.css';

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

nav.innerHTML = `
  <a class="nav-link" href="index.html">Home</a>
  <a class="nav-link" href="about-us.html">About Us</a>
  <div class="nav-dropdown">
    <button class="nav-dropdown-toggle" type="button" aria-expanded="false">Products <span>⌄</span></button>
    <div class="nav-dropdown-menu">
      <a href="taxiway-edge.html">LED Taxiway Edge Elevated Light</a>
      <a href="runway-edge.html">LED Runway Edge Bidirectional Elevated Light</a>
      <a href="unidirectional-elevated.html">LED Unidirectional Elevated Light</a>
    </div>
  </div>
  <a class="nav-link" href="solutions.html">Solutions</a>
  <a class="nav-link" href="services.html">Services</a>
  <a class="nav-link" href="certifications.html">Certifications</a>
  <a class="nav-link" href="contact-us.html">Contact Us</a>
`;

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach((link) => {
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});
const headerCta = document.querySelector('.header-cta');
if (headerCta) headerCta.remove();

const navDropdown = document.querySelector('.nav-dropdown');
const navDropdownToggle = document.querySelector('.nav-dropdown-toggle');

const activeProductLink = document.querySelector(`.nav-dropdown-menu a[href="${currentPage}"]`);
if (activeProductLink) {
  activeProductLink.classList.add('active');
  navDropdownToggle.classList.add('active');
}
if (currentPage === 'products.html') navDropdownToggle.classList.add('active');

navDropdownToggle.addEventListener('click', (event) => {
  event.stopPropagation();
  const open = navDropdownToggle.getAttribute('aria-expanded') === 'true';
  navDropdownToggle.setAttribute('aria-expanded', String(!open));
  navDropdown.classList.toggle('open', !open);
});

document.addEventListener('click', (event) => {
  if (!navDropdown.contains(event.target)) {
    navDropdownToggle.setAttribute('aria-expanded', 'false');
    navDropdown.classList.remove('open');
  }
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
});

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const datasheetToggle = document.querySelector('.datasheet-toggle');
const datasheetMenu = document.querySelector('.datasheet-menu');

if (datasheetToggle && datasheetMenu) {
  datasheetToggle.addEventListener('click', () => {
    const open = datasheetToggle.getAttribute('aria-expanded') === 'true';
    datasheetToggle.setAttribute('aria-expanded', String(!open));
    datasheetMenu.classList.toggle('open', !open);
  });

  document.addEventListener('click', (event) => {
    if (!datasheetMenu.contains(event.target)) {
      datasheetToggle.setAttribute('aria-expanded', 'false');
      datasheetMenu.classList.remove('open');
    }
  });
}

const product = document.body.dataset.product || 'taxiway';
const productData = {
  taxiway: {
    title: 'LED Taxiway Edge Omnidirectional Elevated Light | AeroDiyas',
    description: 'AeroDiyas LED Taxiway Edge Omnidirectional Elevated Light',
    fixture: 'LED Taxiway Edge Omnidirectional Elevated Light product illustration',
    chart: 'LED TAXIWAY EDGE',
    chromaticity: 'ICAO-compliant colour chromaticity',
    badgeColour: 'Blue',
    specs: {
      'Fixture type': 'Elevated LED taxiway light',
      'Net weight': '1.2 kg'
    }
  },
  runway: {
    title: 'LED Runway Edge Bidirectional Elevated Light | AeroDiyas',
    description: 'AeroDiyas LED Runway Edge Bidirectional Elevated Light',
    fixture: 'LED Runway Edge Bidirectional Elevated Light product illustration',
    chart: 'LED RUNWAY EDGE',
    chromaticity: 'Runway edge chromaticity',
    badgeColour: 'White / Yellow / Red',
    specs: {
      'Fixture type': 'Elevated LED runway edge light',
      'Net weight': '1.2 kg'
    }
  },
  unidirectional: {
    title: 'LED Unidirectional Elevated Light | AeroDiyas',
    description: 'AeroDiyas LED Unidirectional Elevated Light',
    fixture: 'LED Unidirectional Elevated Light product illustration',
    chart: 'LED UNIDIRECTIONAL LIGHT',
    chromaticity: 'Runway and approach chromaticity',
    badgeColour: 'White / Red / Green',
    specs: {
      'Fixture type': 'Elevated unidirectional LED fixture',
      'Net weight': 'Baseplate: 1.8 kg; fixture: 2.2 kg'
    }
  }
};

const activeProduct = productData[product];
if (document.body.dataset.product) {
  document.title = activeProduct.title;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', activeProduct.description);
  const productStage = document.querySelector('.product-stage');
  if (productStage) productStage.setAttribute('aria-label', activeProduct.fixture);
}
const chartHeading = document.querySelector('.chart-heading small');
if (chartHeading) chartHeading.textContent = activeProduct.chart;
const performanceBadge = document.querySelector('.performance-badges div:last-child');
if (performanceBadge) {
  const badgeStrong = performanceBadge.querySelector('strong');
  const badgeSpan = performanceBadge.querySelector('span');
  if (badgeStrong) badgeStrong.textContent = activeProduct.badgeColour;
  if (badgeSpan) badgeSpan.textContent = activeProduct.chromaticity;
}

document.querySelectorAll('.spec-grid dl div').forEach((row) => {
  const term = row.querySelector('dt')?.textContent;
  if (term && activeProduct.specs[term]) {
    row.querySelector('dd').textContent = activeProduct.specs[term];
  }
});

const standards = document.querySelector('.standards');
if (standards) standards.id = 'standards';

const footer = document.querySelector('footer');
footer.className = 'site-footer';
footer.innerHTML = `
  <div class="footer-grid">
    <div class="footer-column footer-company">
      <a class="brand brand-footer" href="index.html" aria-label="AeroDiyas home">
        <span class="brand-mark" aria-hidden="true"><span class="pin pin-a"></span><span class="pin pin-b"></span><span class="pin pin-c"></span></span>
        <span class="brand-name">Aero<span>Diyas</span></span>
      </a>
      <h3>Company</h3>
      <a href="about-us.html">About Us</a>
      <a href="products.html">Products</a>
      <a href="solutions.html">Solutions</a>
      <a href="services.html">Services</a>
    </div>
    <div class="footer-column">
      <h3>Quick Links</h3>
      <a href="index.html">Home</a>
      <a href="certifications.html">Certifications</a>
      <a href="contact-us.html">Contact Us</a>
      <a href="#privacy">Privacy Policy</a>
      <a href="#terms">Terms &amp; Conditions</a>
    </div>
    <div class="footer-column footer-contact">
      <h3>Contact Information</h3>
      <p><strong>AeroDiyas Private Limited</strong></p>
      <p>Opposite 66 KV Substation, Airport Road,<br>Rajasansi, Amritsar – 143101</p>
      <a href="mailto:info@aerodiyas.com">info@aerodiyas.com</a>
      <a href="mailto:aerodiyas@gmail.com">aerodiyas@gmail.com</a>
      <a href="tel:+917790000123">+91-7790000123</a>
    </div>
    <div class="footer-column footer-certifications">
      <h3>Certifications</h3>
      <div class="certification-list">
        <span>IEC</span>
        <span>ICAO</span>
        <span>FAA</span>
        <span>DGCA</span>
      </div>
    </div>
  </div>
  <div class="copyright-row">
    <span>© 2026 AeroDiyas Private Limited</span>
    <span>Airfield Lighting Solutions</span>
  </div>
`;
