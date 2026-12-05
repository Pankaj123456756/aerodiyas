import { useState, type FormEvent, type ReactNode } from 'react';
import { products, productCategoryName, productOrder } from '../data/products';
import type { ProductId } from '../types';

const standardReferenceLogos: Record<string, string> = {
  ICAO: '/images/icao-logo.svg',
  FAA: '/images/faa-logo.svg',
  'DGCA / AAI': '/images/dgca-aai-logo.svg',
  IEC: '/images/iec-logo.svg'
};

const productSummaries: Record<ProductId, string> = {
  taxiway: 'Omnidirectional elevated light for taxiway-edge guidance.',
  runway: 'Bidirectional elevated runway-edge light in documented fixture configurations.',
  unidirectional: 'One runway unidirectional-light family with five documented model variants.'
};

interface CorporatePageProps {
  currentPage: string;
}

export function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <div className="home-hero-image" aria-hidden="true" />
        <div className="home-hero-content">
          <p className="eyebrow">
            <span /> AeroDiyas Private Limited
          </p>
          <h1>
            Airfield Lighting
            <br />
            <strong>Solutions</strong>
          </h1>
          <p className="home-hero-copy">
            Explore selected elevated LED lights with product-specific technical information from
            the supplied brochures.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="products.html">
              Explore products <span>→</span>
            </a>
            <a className="button button-ghost" href="contact-us.html">
              Contact us <span>↗</span>
            </a>
          </div>
        </div>
        <aside className="home-portfolio" aria-label="Selected brochure-documented elevated lights">
          <p className="home-portfolio-label">Brochure-documented elevated lights</p>
          {productOrder.map((id) => (
            <a href={products[id].page} key={id}>
              <strong>{products[id].catalogueLabel}</strong>
              <b>→</b>
            </a>
          ))}
          <p className="home-portfolio-note">
            Selected products only; this is not a complete catalogue or a description of
            AeroDiyas's full manufacturing capabilities.
          </p>
        </aside>
      </section>

      <section className="home-products section-shell">
        <div className="section-label">
          <p>Selected Elevated Lights</p>
        </div>
        <div className="home-section-heading">
          <h2>
            Brochure-documented
            <br />
            <em>elevated lights.</em>
          </h2>
          <p>
            Runway and taxiway lights have distinct applications, light distributions and colour
            configurations. Review each product page and its original datasheet separately.
          </p>
        </div>
        <div className="homepage-solution-grid">
          {productOrder.map((id) => (
            <a href={products[id].page} key={id}>
              <h3>{products[id].catalogueLabel}</h3>
              <p>{productSummaries[id]}</p>
              <b>View product →</b>
            </a>
          ))}
        </div>
        <a className="text-link home-all-products" href="products.html">
          Browse listed products <span>→</span>
        </a>
      </section>

      <section className="homepage-solutions section-shell home-solutions" id="solutions">
        <SectionLabel label="Solutions" />
        <div className="solutions-heading">
          <h2>
            Lighting for airfield
            <br />
            <em>applications.</em>
          </h2>
          <p>
            Explore applications represented in the supplied elevated-light brochures.
            Configurations and compatibility details are product-specific.
          </p>
        </div>
        <div className="solution-grid">
          <InfoCard
            title="Runway Lighting"
            description="Bidirectional elevated runway-edge lights are documented on a separate product page."
          />
          <InfoCard
            title="Taxiway Lighting"
            description="Omnidirectional elevated taxiway-edge lights are documented on a separate product page."
          />
          <InfoCard
            title="Approach & Threshold"
            description="A unidirectional elevated light has its own brochure-based product page."
          />
        </div>
        <a className="text-link" href="solutions.html">
          Explore all solutions <span>→</span>
        </a>
      </section>

      <section className="home-services">
        <div className="home-services-inner section-shell">
          <div className="section-label light">
            <p>How We Help</p>
          </div>
          <div className="home-section-heading">
            <h2>
              Product support
              <br />
              <em>that connects.</em>
            </h2>
            <p>
              Reach AeroDiyas for help with product selection, installation information or technical
              questions.
            </p>
          </div>
          <div className="home-service-grid">
            <a href="services.html">
              <h3>Product Consultation</h3>
              <p>Application-focused guidance for runway and taxiway lighting.</p>
              <b>Explore services →</b>
            </a>
            <a href="services.html">
              <h3>Installation Support</h3>
              <p>Mounting and installation information from the supplied product documentation.</p>
              <b>Explore services →</b>
            </a>
            <a href="services.html">
              <h3>Technical Support</h3>
              <p>Assistance with specifications, ordering codes and product selection.</p>
              <b>Explore services →</b>
            </a>
          </div>
        </div>
      </section>

      <section className="home-standards" id="certifications">
        <div className="home-standards-copy">
          <SectionLabel label="Standards References" />
          <h2>Standards referenced in product documentation.</h2>
          <p>
            These are references listed across product documentation, not blanket claims for every
            product. Check the applicable datasheet for specific compliance information.
          </p>
          <div className="home-standard-list">
            <div>
              <img src={standardReferenceLogos.ICAO} alt="ICAO" />
              <span>Annex 14, Volume I</span>
            </div>
            <div>
              <img src={standardReferenceLogos.FAA} alt="FAA" />
              <span>AC 150/5345-46E</span>
            </div>
            <div>
              <img src={standardReferenceLogos['DGCA / AAI']} alt="DGCA and AAI" />
              <span>Product-specific references</span>
            </div>
            <div>
              <img src={standardReferenceLogos.IEC} alt="IEC" />
              <span>TS 61827</span>
            </div>
          </div>
        </div>
        <div className="home-standards-aside">
          <a className="button button-primary" href="certifications.html">
            View all references <span>→</span>
          </a>
        </div>
      </section>

      <section className="home-contact">
        <div>
          <p>Talk to AeroDiyas</p>
          <h2>
            Looking for a
            <br />
            <em>lighting solution?</em>
          </h2>
        </div>
        <a className="button button-primary" href="contact-us.html">
          Contact us <span>→</span>
        </a>
      </section>
    </main>
  );
}

export function AboutPage() {
  return (
    <main>
      <CorporateHero eyebrow="Company Overview">
        About <strong>AeroDiyas</strong>
      </CorporateHero>
      <section className="corporate-content section-shell about-overview">
        <SectionLabel label="Company Information from the Brochure" />
        <div className="corporate-grid">
          <h2>
            Smart Technology
            <br />
            <em>for Safer Landing</em>
          </h2>
          <div>
            <p>
              AeroDiyas Private Limited is identified in the product brochure. The brochure also
              displays the #startupindia tag with reference DIPP177994 and marks the products
              “Made in India.”
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ProductsPage() {
  return (
    <main>
      <CorporateHero eyebrow="Airfield Ground Lighting">
        Selected <strong>Elevated Lights</strong>
      </CorporateHero>
      <section className="corporate-content section-shell">
        <SectionLabel label={productCategoryName} />
        <p className="catalogue-scope-note">
          This page lists selected elevated lights documented in the supplied brochures. Runway
          and taxiway lights are separate products with different applications, light
          distributions and colour configurations. This selection is not a complete AeroDiyas
          catalogue or a statement of manufacturing capabilities.
        </p>
        <div className="solution-grid product-grid">
          {productOrder.map((id) => (
            <a className="product-card" href={products[id].page} key={id}>
              <div className="product-card-visual">
                <img
                  src={products[id].catalogueImage}
                  alt={products[id].catalogueImageAlt}
                />
              </div>
              <h2>{products[id].catalogueLabel}</h2>
              <p>{productSummaries[id]}</p>
              <dl className="product-card-specs">
                {products[id].highlights
                  .filter((highlight) => highlight.label !== 'Application')
                  .map((highlight) => (
                    <div key={highlight.label}>
                      <dt>{highlight.label}</dt>
                      <dd>{highlight.value}</dd>
                    </div>
                  ))}
              </dl>
              <b>View product →</b>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export function SolutionsPage() {
  return (
    <main>
      <CorporateHero eyebrow="Airfield Lighting">
        Applications for <strong>Airfield Lights</strong>
      </CorporateHero>
      <section className="corporate-content section-shell">
        <SectionLabel label="Solutions" />
        <p className="catalogue-scope-note">
          The examples below describe applications represented in the supplied elevated-light
          brochures; they do not define AeroDiyas's complete product or manufacturing scope.
        </p>
        <div className="solution-grid">
          <InfoCard
            title="Runway Lighting"
            description="See the separate elevated runway-light page for its documented application and configurations."
          />
          <InfoCard
            title="Taxiway Lighting"
            description="See the separate omnidirectional elevated taxiway-light page for its product details."
          />
          <InfoCard
            title="Approach & Threshold"
            description="A separate page covers the brochure-documented unidirectional elevated light."
          />
        </div>
      </section>
    </main>
  );
}

export function ServicesPage() {
  return (
    <main className="services-page">
      <CorporateHero eyebrow="Product Documentation">
        Technical <strong>Information</strong>
      </CorporateHero>

      <section className="corporate-content section-shell service-documentation">
        <SectionLabel label="Information from All Three Brochures" />
        <div className="corporate-grid">
          <h2>
            Technical details
            <br />
            <em>from the source.</em>
          </h2>
          <div>
            <p>
              The three supplied brochures cover the bidirectional runway-edge, omnidirectional
              taxiway-edge and unidirectional runway lights. Their technical information includes
              product specifications, installation references, photometric performance, component
              and dimension drawings, and ordering codes. Details vary by product; refer to its
              brochure.
            </p>
            <a className="text-link" href="client-resources.html">
              View product resources <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export function ClientResourcesPage() {
  return (
    <main>
      <CorporateHero eyebrow="Client Resources">
        Product <strong>Documentation</strong>
      </CorporateHero>
      <section className="corporate-content section-shell">
        <SectionLabel label="Downloads and References" />
        <div className="corporate-grid">
          <h2>
            Brochures and
            <br />
            <em>datasheets.</em>
          </h2>
          <div>
            <p>
              Access the technical datasheets and product references supplied by AeroDiyas.
              Each document applies only to the product and model shown on its page.
            </p>
            <a className="text-link" href="contact-us.html">
              Request product support <span>→</span>
            </a>
          </div>
        </div>
        <div className="resource-grid">
          {productOrder.map((id) => (
            <article className="resource-card" key={id}>
              <span>Technical Datasheet</span>
              <h2>{products[id].catalogueLabel}</h2>
              <p>{productSummaries[id]}</p>
              <div className="resource-actions">
                <a href={products[id].page}>View product <b>→</b></a>
                <a href={products[id].sourcePdf} download>Download PDF <b>↗</b></a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export function LanguagePage() {
  return (
    <main>
      <CorporateHero eyebrow="Website Language">
        Choose <strong>Your Language</strong>
      </CorporateHero>
      <section className="corporate-content section-shell language-page">
        <SectionLabel label="Language Preference" />
        <div className="corporate-grid">
          <h2>
            Available
            <br />
            <em>languages.</em>
          </h2>
          <p>
            Select the language you prefer for browsing AeroDiyas product and company information.
          </p>
        </div>
        <div className="language-grid">
          <a className="language-card" href="index.html?lang=en">
            <span>English</span>
            <strong>Continue in English <b>→</b></strong>
          </a>
          <a className="language-card" href="index.html?lang=hi">
            <span>हिन्दी</span>
            <strong>Hindi <b>→</b></strong>
          </a>
        </div>
      </section>
    </main>
  );
}

export function LoginPage() {
  return (
    <main>
      <CorporateHero eyebrow="Client Access">
        AeroDiyas <strong>Login</strong>
      </CorporateHero>
      <section className="corporate-content section-shell login-page">
        <SectionLabel label="Secure Client Portal" />
        <div className="login-layout">
          <div className="login-copy">
            <h2>
              Welcome
              <br />
              <em>back.</em>
            </h2>
            <p>Sign in or create an account to access AeroDiyas client resources and project information.</p>
          </div>
          <div className="auth-cards">
            <form className="login-form" onSubmit={(event) => event.preventDefault()}>
              <span className="auth-card-label">Existing client</span>
              <h3>Sign in</h3>
              <label>
                Email address
                <input type="email" name="email" placeholder="name@company.com" required />
              </label>
              <label>
                Password
                <input type="password" name="password" placeholder="Enter your password" required />
              </label>
              <button className="button button-primary" type="submit">Login <span>→</span></button>
              <a className="text-link" href="contact-us.html">Need access? <span>↗</span></a>
            </form>
            <form className="login-form signup-form" onSubmit={(event) => event.preventDefault()}>
              <span className="auth-card-label">New client</span>
              <h3>Create account</h3>
              <label>
                Full name
                <input type="text" name="name" placeholder="Your name" required />
              </label>
              <label>
                Email address
                <input type="email" name="email" placeholder="name@company.com" required />
              </label>
              <label>
                Password
                <input type="password" name="password" placeholder="Create a password" minLength={8} required />
              </label>
              <button className="button button-primary" type="submit">Sign up <span>→</span></button>
              <a className="text-link" href="contact-us.html">Have a question? <span>↗</span></a>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export function CertificationsPage() {
  return (
    <main>
      <CorporateHero eyebrow="Standards References">
        Product <strong>References</strong>
      </CorporateHero>
      <section className="corporate-content section-shell">
        <SectionLabel label="Brochure References" />
        <p className="catalogue-scope-note">
          These standards are references in product documentation, not blanket certifications or
          claims for every product. Consult the applicable datasheet for product-specific details.
        </p>
        <div className="solution-grid">
          <InfoCard image={standardReferenceLogos.ICAO} imageAlt="ICAO" title="Annex 14, Volume I" />
          <InfoCard image={standardReferenceLogos.FAA} imageAlt="FAA" title="AC 150/5345-46E" />
          <InfoCard
            image={standardReferenceLogos['DGCA / AAI']}
            imageAlt="DGCA and AAI"
            title="Product-specific references"
          />
          <InfoCard image={standardReferenceLogos.IEC} imageAlt="IEC" title="TS 61827" />
        </div>
      </section>
    </main>
  );
}

function ContactMethodIcon({ type }: { type: 'email' | 'phone' | 'location' }) {
  const paths = {
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M7 3h3l2 5-2 1.5a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 5c0-1.1.9-2 2-2Z" />,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>
  };

  return (
    <span className="contact-method-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        {paths[type]}
      </svg>
    </span>
  );
}

function ProductEnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const getValue = (name: string) => {
      const value = formData.get(name);
      return typeof value === 'string' ? value : '';
    };

    try {
      const response = await fetch('/api/product-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: getValue('name'),
          company: getValue('company'),
          email: getValue('email'),
          phone: getValue('phone'),
          product: getValue('product'),
          model: getValue('model'),
          message: getValue('message'),
          website: getValue('website')
        })
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error('The server returned an invalid response. Please try again.');
      }

      if (typeof payload !== 'object' || payload === null) {
        throw new Error('The server returned an invalid response. Please try again.');
      }

      const error = 'error' in payload && typeof payload.error === 'string' ? payload.error : undefined;
      const message = 'message' in payload && typeof payload.message === 'string' ? payload.message : undefined;

      if (!response.ok) {
        throw new Error(error ?? 'We could not submit your enquiry. Please try again.');
      }
      if (!message) {
        throw new Error('The server returned an invalid response. Please try again.');
      }

      setSubmissionStatus({ type: 'success', message });
      form.reset();
    } catch (error) {
      setSubmissionStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'We could not submit your enquiry. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="product-enquiry-form" onSubmit={submitEnquiry}>
      <div className="product-enquiry-fields">
        <label>
          Full name <span aria-hidden="true">*</span>
          <input type="text" name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label>
          Company <span className="optional-label">(optional)</span>
          <input type="text" name="company" autoComplete="organization" maxLength={120} />
        </label>
        <label>
          Email address <span aria-hidden="true">*</span>
          <input type="email" name="email" autoComplete="email" maxLength={254} required />
        </label>
        <label>
          Phone number <span className="optional-label">(optional)</span>
          <input type="tel" name="phone" autoComplete="tel" maxLength={32} />
        </label>
        <label>
          Product <span aria-hidden="true">*</span>
          <select name="product" defaultValue="" required>
            <option value="" disabled>Select a product</option>
            {productOrder.map((id) => (
              <option value={id} key={id}>{products[id].catalogueLabel}</option>
            ))}
          </select>
        </label>
        <label>
          Model <span className="optional-label">(optional)</span>
          <input type="text" name="model" maxLength={100} />
        </label>
        <label className="product-enquiry-message">
          How can we help? <span aria-hidden="true">*</span>
          <textarea name="message" rows={5} minLength={10} maxLength={3000} required />
        </label>
      </div>
      <label className="product-enquiry-honeypot" aria-hidden="true">
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      {submissionStatus && (
        <p
          className={`product-enquiry-status ${submissionStatus.type}`}
          role={submissionStatus.type === 'error' ? 'alert' : 'status'}
        >
          {submissionStatus.message}
        </p>
      )}
      <div className="product-enquiry-submit">
        <p>Your enquiry will be sent securely to the AeroDiyas team.</p>
        <button className="button button-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending enquiry…' : 'Submit enquiry'} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}

export function ContactPage() {
  return (
    <main className="contact-page">
      <CorporateHero eyebrow="Get in Touch">
        Contact <strong>AeroDiyas</strong>
      </CorporateHero>

      <section className="corporate-content section-shell contact-intro">
        <SectionLabel label="Contact AeroDiyas" />
        <div className="corporate-grid">
          <h2>
            Let’s talk about
            <br />
            <em>your application.</em>
          </h2>
          <div>
            <p>
              Contact us with questions about AeroDiyas runway, taxiway or approach-lighting
              products.
            </p>
            <p>
              If available, include the product name, model or relevant datasheet details so we
              can understand your enquiry.
            </p>
            <a className="text-link" href="products.html">
              Browse listed products <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="corporate-content section-shell contact-methods">
        <SectionLabel label="Contact Information" />
        <AboutSectionHeading
          title={
            <>
              Reach our
              <br />
              <em>team directly.</em>
            </>
          }
          description="Choose the contact method that works best for your product or technical enquiry."
        />
        <div className="contact-channel-grid">
          <article className="contact-channel">
            <ContactMethodIcon type="email" />
            <span className="contact-method-label">Email</span>
            <h3>General Enquiries</h3>
            <div className="contact-method-links">
              <a href="mailto:info@aerodiyas.com">info@aerodiyas.com</a>
              <a href="mailto:aerodiyas@gmail.com">aerodiyas@gmail.com</a>
            </div>
            <small>Send us an email</small>
          </article>
          <article className="contact-channel">
            <ContactMethodIcon type="phone" />
            <span className="contact-method-label">Phone</span>
            <h3>Call Us</h3>
            <a className="contact-method-primary" href="tel:+917790000123">+91-7790000123</a>
            <a className="contact-method-action" href="tel:+917790000123">
              Call AeroDiyas <span aria-hidden="true">→</span>
            </a>
          </article>
          <article className="contact-channel">
            <ContactMethodIcon type="location" />
            <span className="contact-method-label">Office</span>
            <h3>AeroDiyas Private Limited</h3>
            <address>
              Opposite 66 KV Substation, Airport Road,
              <br />
              Rajasansi, Amritsar – 143101
            </address>
            <a
              className="contact-method-action"
              href="https://www.google.com/maps/search/?api=1&query=Opposite+66+KV+Substation,+Airport+Road,+Rajasansi,+Amritsar-143101"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <section className="corporate-content section-shell contact-products">
        <SectionLabel label="Product Enquiries" />
        <AboutSectionHeading
          title={
            <>
              Find the right
              <br />
              <em>product details.</em>
            </>
          }
          description="Send your product question to the AeroDiyas team. If available, include the model or datasheet details."
        />
        <div className="product-enquiry-card">
          <div className="product-enquiry-card-heading">
            <span>Product support</span>
            <h3>Tell us what you need</h3>
            <p>Share your contact details and the product you’re asking about. Fields marked with * are required.</p>
          </div>
          <ProductEnquiryForm />
        </div>
      </section>

      <section className="home-contact contact-cta">
        <div>
          <p>Have a product question?</p>
          <h2>
            Start a
            <br />
            <em>conversation.</em>
          </h2>
        </div>
        <div className="contact-cta-actions">
          <a className="button button-primary" href="mailto:info@aerodiyas.com">
            Email AeroDiyas <span>↗</span>
          </a>
          <a className="text-link" href="tel:+917790000123">
            Call +91-7790000123 <span>→</span>
          </a>
        </div>
      </section>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main>
      <CorporateHero eyebrow="AeroDiyas">
        Page <strong>Not Found</strong>
      </CorporateHero>
      <section className="corporate-content section-shell">
        <p>This page could not be found.</p>
        <a className="text-link" href="index.html">
          Return home <span>→</span>
        </a>
      </section>
    </main>
  );
}

function CorporateHero({
  eyebrow,
  children
}: {
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <section className="corporate-hero">
      <p>{eyebrow}</p>
      <h1>{children}</h1>
    </section>
  );
}

function SectionLabel({
  label,
  light = false
}: {
  label: string;
  light?: boolean;
}) {
  return (
    <div className={`section-label${light ? ' light' : ''}`}>
      <p>{label}</p>
    </div>
  );
}

function AboutSectionHeading({
  title,
  description
}: {
  title: ReactNode;
  description: string;
}) {
  return (
    <div className="about-section-heading">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function SupportCard({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

function DocumentCard({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

function InfoCard({
  number,
  title,
  description,
  image,
  imageAlt
}: {
  number?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <article>
      {number && <span>{number}</span>}
      {image && <img className="reference-card-logo" src={image} alt={imageAlt ?? ''} />}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </article>
  );
}
