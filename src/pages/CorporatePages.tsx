import type { ReactNode } from 'react';
import { products, productCategoryName, productOrder } from '../data/products';
import type { ProductId } from '../types';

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

      <section className="home-intro section-shell">
        <div className="section-label">
          <p>About AeroDiyas</p>
        </div>
        <div className="home-intro-grid">
          <h2>
            Focused lighting
            <br />
            <em>for airfields.</em>
          </h2>
          <div>
            <p>
              This website presents selected elevated-light products documented in AeroDiyas
              brochures. Each product has its own application, configuration and technical details.
            </p>
            <p>
              The brochures cover specific elevated fixtures; they are not a complete catalogue and
              do not describe AeroDiyas's full manufacturing capabilities.
            </p>
            <a className="text-link" href="about-us.html">
              Learn about AeroDiyas <span>→</span>
            </a>
          </div>
        </div>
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
              <strong>ICAO</strong>
              <span>Annex 14, Volume I</span>
            </div>
            <div>
              <strong>FAA</strong>
              <span>AC 150/5345-46E</span>
            </div>
            <div>
              <strong>DGCA / AAI</strong>
              <span>Product-specific references</span>
            </div>
            <div>
              <strong>IEC</strong>
              <span>TS 61827</span>
            </div>
          </div>
        </div>
        <a className="button button-primary" href="certifications.html">
          View all references <span>→</span>
        </a>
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
        <SectionLabel label="Who We Are" />
        <div className="corporate-grid">
          <h2>
            Airfield lighting
            <br />
            <em>with purpose.</em>
          </h2>
          <div>
            <p>
              This website presents selected elevated-light products documented in AeroDiyas
              brochures. Each product has its own application, configuration and technical details.
            </p>
            <p>
              The brochures cover specific elevated fixtures; they are not a complete catalogue and
              do not describe AeroDiyas's full manufacturing capabilities.
            </p>
          </div>
        </div>
      </section>
      <section className="corporate-content section-shell about-products">
        <SectionLabel label="Selected Elevated Lights" />
        <AboutSectionHeading
          title={
            <>
              Lighting for airfield
              <br />
              <em>applications.</em>
            </>
          }
          description="Runway, taxiway and approach fixtures are presented on separate product pages with their own brochure-based technical details."
        />
        <div className="solution-grid">
          {productOrder.map((id) => (
            <article key={id}>
              <h2>{products[id].catalogueLabel}</h2>
              <p>{productSummaries[id]}</p>
              <a className="text-link" href={products[id].page}>
                Explore product <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="about-support">
        <div className="section-shell">
          <SectionLabel label="How We Support" light />
          <AboutSectionHeading
            title={
              <>
                Practical product
                <br />
                <em>support.</em>
              </>
            }
            description="Get in touch with AeroDiyas for help reviewing product information and identifying the right documentation for your requirements."
          />
          <div className="home-service-grid">
            <SupportCard
              title="Product Selection"
              description="Discuss lighting type, fixture colour and application using the relevant product information."
            />
            <SupportCard
              title="Technical Documentation"
              description="Review product specifications, diagrams and ordering information in the supplied datasheets."
            />
            <SupportCard
              title="Product Enquiries"
              description="Contact our team with questions about AeroDiyas products and their documented configurations."
            />
          </div>
        </div>
      </section>
      <section className="corporate-content section-shell about-documentation">
        <SectionLabel label="Technical Information" />
        <AboutSectionHeading
          title={
            <>
              Details from the
              <br />
              <em>source.</em>
            </>
          }
          description="Product pages use information and diagrams from their corresponding technical datasheets. Standards and specifications are product-specific; consult the applicable datasheet before selection or installation."
        />
        <div className="about-document-grid">
          <DocumentCard
            title="Technical Specifications"
            description="Review electrical, mechanical and environmental information provided for the product."
          />
          <DocumentCard
            title="Diagrams & Dimensions"
            description="Find original photometric and installation references, component drawings and dimensions where available."
          />
          <DocumentCard
            title="Ordering Information"
            description="Check the product-specific ordering codes and configuration details in the original documentation."
          />
        </div>
        <a className="text-link" href="products.html">
          Browse product catalogue <span>→</span>
        </a>
      </section>
      <section className="home-contact about-contact">
        <div>
          <p>Connect with AeroDiyas</p>
          <h2>
            Discuss your
            <br />
            <em>requirements.</em>
          </h2>
        </div>
        <a className="button button-primary" href="contact-us.html">
          Contact us <span>→</span>
        </a>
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
  const supportAreas = [
    {
      href: 'products.html',
      title: 'Product Selection',
      description:
        'Review runway, taxiway and approach lighting options against the application you are considering.',
      action: 'Explore products →'
    },
    {
      href: 'products.html',
      title: 'Technical Documentation',
      description:
        'Find product specifications, original diagrams and ordering information in the available datasheets.',
      action: 'Browse product pages →'
    },
    {
      href: 'contact-us.html',
      title: 'Product Enquiries',
      description:
        'Contact AeroDiyas with questions about listed products, their documented configurations or technical details.',
      action: 'Get in touch →'
    }
  ];

  return (
    <main className="services-page">
      <CorporateHero eyebrow="Services and Technical Support">
        Support for <strong>Airfield Lighting</strong>
      </CorporateHero>

      <section className="corporate-content section-shell service-overview">
        <SectionLabel label="Service Overview" />
        <div className="corporate-grid">
          <h2>
            Practical help for
            <br />
            <em>product decisions.</em>
          </h2>
          <div>
            <p>
              AeroDiyas provides product-focused assistance for its elevated LED runway, taxiway
              and approach-lighting range.
            </p>
            <p>
              Share your application or product questions with our team. We can help you review
              the published product information, specifications, diagrams and ordering details.
            </p>
            <a className="text-link" href="contact-us.html">
              Discuss your requirements <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="home-services services-offerings">
        <div className="section-shell">
          <SectionLabel label="How We Help" light />
          <div className="home-section-heading">
            <h2>
              Product support
              <br />
              <em>and information.</em>
            </h2>
            <p>
              Support is centred on AeroDiyas products and the technical information available
              for each product.
            </p>
          </div>
          <div className="home-service-grid">
            {supportAreas.map((area) => (
              <a href={area.href} key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <b>{area.action}</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="corporate-content section-shell service-process">
        <SectionLabel label="Getting Started" />
        <AboutSectionHeading
          title={
            <>
              Start with your
              <br />
              <em>application.</em>
            </>
          }
          description="A few product details can help make an enquiry more specific. Refer to the product page or datasheet where possible."
        />
        <div className="about-document-grid">
          <DocumentCard
            title="Identify the Application"
            description="Let us know whether your enquiry relates to runway, taxiway or approach lighting."
          />
          <DocumentCard
            title="Share Product Details"
            description="Include a product name, model or ordering-code question if you have one."
          />
          <DocumentCard
            title="Contact AeroDiyas"
            description="Use the contact page or email our team with your product or documentation question."
          />
        </div>
      </section>

      <section className="corporate-content section-shell service-range">
        <SectionLabel label="Listed Products" />
        <AboutSectionHeading
          title={
            <>
              Explore listed
              <br />
              <em>product pages.</em>
            </>
          }
          description="Each page covers a selected elevated light and links to its original technical datasheet."
        />
        <div className="homepage-solution-grid">
          {productOrder.map((id) => (
            <a href={products[id].page} key={id}>
              <h3>{products[id].heroTitle.firstLine}</h3>
              <p>{productSummaries[id]}</p>
              <b>View product →</b>
            </a>
          ))}
        </div>
      </section>

      <section className="home-contact services-contact">
        <div>
          <p>Product enquiries</p>
          <h2>
            Talk to
            <br />
            <em>AeroDiyas.</em>
          </h2>
        </div>
        <div>
          <a className="button button-primary" href="contact-us.html">
            Contact us <span>→</span>
          </a>
          <a className="text-link" href="mailto:info@aerodiyas.com">
            Email our team <span>↗</span>
          </a>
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
          <InfoCard number="ICAO" title="Annex 14, Volume I" />
          <InfoCard number="FAA" title="AC 150/5345-46E" />
          <InfoCard number="DGCA / AAI" title="Product-specific references" />
          <InfoCard number="IEC" title="TS 61827" />
        </div>
      </section>
    </main>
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
          <a className="contact-channel" href="mailto:info@aerodiyas.com">
            <span>Email</span>
            <h3>General Enquiries</h3>
            <strong>info@aerodiyas.com</strong>
            <small>Send an email →</small>
          </a>
          <a className="contact-channel" href="mailto:aerodiyas@gmail.com">
            <span>Email</span>
            <h3>Contact AeroDiyas</h3>
            <strong>aerodiyas@gmail.com</strong>
            <small>Send an email →</small>
          </a>
          <a className="contact-channel" href="tel:+917790000123">
            <span>Phone</span>
            <h3>Call Us</h3>
            <strong>+91-7790000123</strong>
            <small>Call AeroDiyas →</small>
          </a>
          <article className="contact-channel">
            <span>Office</span>
            <h3>AeroDiyas Private Limited</h3>
            <address>
              Opposite 66 KV Substation, Airport Road,
              <br />
              Rajasansi, Amritsar – 143101
            </address>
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
          description="Explore the product pages and original datasheets before contacting us about a specific fixture or application."
        />
        <div className="homepage-solution-grid">
          {productOrder.map((id) => (
            <a href={products[id].page} key={id}>
              <h3>{products[id].heroTitle.firstLine}</h3>
              <p>{productSummaries[id]}</p>
              <b>View product →</b>
            </a>
          ))}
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
  description
}: {
  number?: string;
  title: string;
  description?: string;
}) {
  return (
    <article>
      {number && <span>{number}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </article>
  );
}
