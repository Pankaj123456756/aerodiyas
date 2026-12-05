import type { ReactNode } from 'react';
import { products } from '../data/products';
import type { ProductData } from '../types';

const standardReferenceLogos: Record<string, string> = {
  ICAO: '/images/icao-logo.svg',
  FAA: '/images/faa-logo.svg',
  'DGCA / AAI': '/images/dgca-aai-logo.svg',
  IEC: '/images/iec-logo.svg'
};

interface ProductPageProps {
  product: ProductData;
}

export function ProductPage({ product }: ProductPageProps) {
  const pdf = product.sourcePdf;

  return (
    <main>
      <section className="hero" id="overview">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-overlay" />
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <a href="products.html">Products</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.catalogueLabel}</span>
        </nav>
        <div className="hero-content">
          <p className="eyebrow">
            <span /> Airfield Lighting Solutions
          </p>
          <h1>
            {product.heroTitle.firstLine}
            <br />
            <strong>{product.heroTitle.emphasis}</strong>
          </h1>
          <p className="hero-copy">{product.heroCopy}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#specifications">
              Explore product <span>↓</span>
            </a>
            <a className="button button-ghost" href={pdf} download>
              Download datasheet <span>↗</span>
            </a>
          </div>
        </div>
        <div className="product-stage" aria-label={product.imageAlt}>
          <iframe
            src={`${pdf}#page=${product.heroPdfPage ?? 1}&view=FitH`}
            title={`Original ${product.imageAlt} from the product datasheet`}
          />
        </div>
      </section>

      <section className="intro section-shell">
        <SectionLabel label="Product Overview" />
        <div className="intro-grid">
          <h2>
            Guidance you can
            <br />
            <em>trust.</em>
          </h2>
          <div className="intro-copy">
            <p className="lead">{product.overviewLead}</p>
            <p>{product.overview}</p>
            <a className="text-link" href="#features">
              Discover the technology <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section
        className="product-highlights"
        aria-label={product.modelVariants ? 'Runway unidirectional product family and variants' : 'Model name and fixture colour'}
      >
        <div className="section-shell">
          <SectionLabel
            label={product.modelVariants ? 'Product Family and Variants' : 'Model Name and Fixture Colours'}
          />
        </div>
        <div className="trust-strip">
          {product.highlights.map((highlight) => (
            <div key={highlight.label}>
              <small>{highlight.label}</small>
              <strong>
                {highlight.hasBlueDot && <i className="blue-dot" />}
                {highlight.value}
              </strong>
            </div>
          ))}
        </div>
        {product.modelVariants && (
          <section
            className="product-model-variants section-shell"
            aria-labelledby="model-variants-heading"
          >
            <div className="model-variants-intro">
              <div>
                <p>Runway Unidirectional Lighting</p>
                <h2 id="model-variants-heading">Five model variants</h2>
              </div>
              <p>
                The brochure groups these five type codes under one product family; they are
                variants, not five separate products.
              </p>
            </div>
            <div className="model-variant-grid">
              {product.modelVariants.map((variant) => (
                <article key={variant.code}>
                  <span>{variant.code}</span>
                  <h3>{variant.name}</h3>
                </article>
              ))}
            </div>
            <p className="model-variants-note">
              Model codes and application names follow the supplied technical datasheet. Check
              that datasheet for model-specific ordering and technical details.
            </p>
          </section>
        )}
      </section>

      <section className="standards section-shell" id="standards">
        <SectionLabel label="Standards and Compliance" />
        <p className="standards-title">References stated in the product datasheet</p>
        <div className="standards-grid">
          {product.standards.map((standard) => (
            <div key={`${standard.name}-${standard.detail}`}>
              {standardReferenceLogos[standard.name] ? (
                <img
                  className="standard-reference-logo"
                  src={standardReferenceLogos[standard.name]}
                  alt={standard.name}
                />
              ) : (
                <span>{standard.name}</span>
              )}
              <small>{standard.detail}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="features" id="features">
        <div className="features-image">
          <div className="runway-lines" />
        </div>
        <div className="features-content">
          <SectionLabel label="Salient Features" light />
          <h2>
            Built for every
            <br />
            <em>condition.</em>
          </h2>
          <div className="feature-list">
            {product.features.map((feature) => (
              <article key={feature.title}>
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specs section-shell" id="specifications">
        <SectionLabel label="Technical Specifications" />
        <h2>
          Proven by
          <br />
          <em>engineering.</em>
        </h2>
        <div className="spec-grid">
          {product.specificationGroups.map((group) => (
            <div
              className={`spec-column${group.title === 'Environment' ? ' environment' : ''}${group.title === 'Power Consumption' ? ' power' : ''}`}
              key={group.title}
            >
              <h3>{group.title}</h3>
              <dl>
                {group.rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="performance">
        <div className="performance-content">
          <SectionLabel label="Photometric Performance" light />
          <h2>
            Precise light.
            <br />
            <em>Clear guidance.</em>
          </h2>
          <div className="performance-badges">
            {product.photometricBadges.map((badge) => (
              <div key={badge.title}>
                <strong>{badge.title}</strong>
                <span>{badge.detail}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="chart-card" aria-label="Photometric performance chart">
          <iframe
            className="pdf-performance"
            src={`${pdf}#page=${product.photometricPage ?? 3}&view=FitH`}
            title={`Original ${product.heroTitle.firstLine} photometric performance graph`}
          />
        </div>
      </section>

      <ProductDocumentSection
        id="installation"
        label="Installation Diagrams"
        heading={
          <>
            Installation
            <br />
            <em>diagrams.</em>
          </>
        }
        pdf={pdf}
        page={product.documentPages?.installation ?? 3}
        title={`${product.heroTitle.firstLine} original installation diagrams`}
        download
      />

      <ProductDocumentSection
        id="components"
        label="Components and Dimensions"
        heading={
          <>
            Components &amp;
            <br />
            <em>dimensions.</em>
          </>
        }
        pdf={pdf}
        page={product.documentPages?.components ?? 4}
        title={`${product.heroTitle.firstLine} original component and dimension drawings`}
      />

      <section className="ordering-codes product-doc-section" id="ordering-codes">
        <div className="section-shell">
          <SectionLabel label="Ordering Codes" />
          <h2>
            Configure by
            <br />
            <em>ordering code.</em>
          </h2>
          {product.orderingCodes ? (
            <div className="ordering-grid">
              {product.orderingCodes.map((item, index) => (
                <article key={`${item.label}-${item.code}-${index}`}>
                  <small>{item.label}</small>
                  <strong>{item.code}</strong>
                  <span>{item.meaning}</span>
                </article>
              ))}
            </div>
          ) : (
            <div className="diagram-frame">
              <iframe
                src={`${pdf}#page=${product.documentPages?.ordering ?? 4}&view=FitH`}
                title={`${product.heroTitle.firstLine} original ordering code table`}
              />
            </div>
          )}
          <a className="text-link" href={`${pdf}#page=${product.documentPages?.ordering ?? 4}`} target="_blank" rel="noopener">
            View complete ordering-code table <span>→</span>
          </a>
        </div>
      </section>

      <section className="product-related section-shell" aria-labelledby="related-products-heading">
        <SectionLabel label="Related Products" />
        <div className="about-section-heading">
          <h2 id="related-products-heading">
            Explore the
            <br />
            <em>listed products.</em>
          </h2>
          <p>
            Compare other brochure-documented elevated lights; each page has its own product
            details and technical documentation.
          </p>
        </div>
        <div className="homepage-solution-grid">
          {(product.relatedProducts ?? []).map((id) => (
            <RelatedProduct key={id} id={id} />
          ))}
          <a href="products.html">
            <h3>Product Catalogue</h3>
            <p>Browse the selected brochure-based product pages.</p>
            <b>View catalogue →</b>
          </a>
        </div>
      </section>

      <section className="cta" id="contact">
        <div>
          <p>Product enquiry</p>
          <h2>
            Discuss your
            <br />
            <em>requirements.</em>
          </h2>
        </div>
        <a className="button button-primary" href="contact-us.html">
          Contact AeroDiyas <span>→</span>
        </a>
      </section>
    </main>
  );
}

function ProductDocumentSection({
  id,
  label,
  heading,
  pdf,
  page,
  title,
  download = false
}: {
  id: string;
  label: string;
  heading: ReactNode;
  pdf: string;
  page: number;
  title: string;
  download?: boolean;
}) {
  return (
    <section className={`product-doc-section ${id}`} id={id}>
      <div className="section-shell">
        <SectionLabel label={label} />
        <h2>{heading}</h2>
        <div className="diagram-frame">
          <iframe src={`${pdf}#page=${page}&view=FitH`} title={title} />
          {download && (
            <a className="text-link" href={pdf} download>
              Download original datasheet <span>→</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function RelatedProduct({ id }: { id: keyof typeof products }) {
  const related = products[id];
  return (
    <a href={related.page}>
      <h3>{related.catalogueLabel}</h3>
      <p>{related.overviewLead}</p>
      <b>View product →</b>
    </a>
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
