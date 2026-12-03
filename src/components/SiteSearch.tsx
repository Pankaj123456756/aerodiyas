import type { FormEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { products, productCategoryName } from '../data/products';
import type { ProductData } from '../types';

interface SearchEntry {
  href: string;
  title: string;
  category: 'Page' | 'Product';
  searchText: string;
}

interface SiteSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

const pageEntries: SearchEntry[] = [
  {
    href: 'index.html',
    title: 'Home',
    category: 'Page',
    searchText: 'home AeroDiyas airfield lighting'
  },
  {
    href: 'about-us.html',
    title: 'About Us',
    category: 'Page',
    searchText: 'about company AeroDiyas airfield lighting'
  },
  {
    href: 'products.html',
    title: 'Products',
    category: 'Page',
    searchText: `products product catalogue ${productCategoryName} runway taxiway approach LED`
  },
  {
    href: 'solutions.html',
    title: 'Solutions',
    category: 'Page',
    searchText: 'solutions runway taxiway approach CCR AFL airfield'
  },
  {
    href: 'services.html',
    title: 'Services',
    category: 'Page',
    searchText: 'services product selection technical documentation support'
  },
  {
    href: 'certifications.html',
    title: 'Standards References',
    category: 'Page',
    searchText: 'standards references ICAO FAA DGCA AAI IEC Annex 14'
  },
  {
    href: 'contact-us.html',
    title: 'Contact Us',
    category: 'Page',
    searchText: 'contact AeroDiyas email phone address enquiries'
  }
];

const productEntries: SearchEntry[] = Object.values(products).map((product: ProductData) => ({
  href: product.page,
  title: product.catalogueLabel,
  category: 'Product',
  searchText: [
    productCategoryName,
    product.catalogueLabel,
    product.title,
    product.description,
    product.heroTitle.firstLine,
    product.heroTitle.emphasis,
    product.heroCopy,
    product.overviewLead,
    product.overview,
    ...product.highlights.flatMap((highlight) => [highlight.label, highlight.value]),
    ...product.standards.flatMap((standard) => [standard.name, standard.detail]),
    ...product.features.flatMap((feature) => [feature.title, feature.description]),
    ...product.specificationGroups.flatMap((group) => [
      group.title,
      ...group.rows.flatMap((row) => [row.label, row.value])
    ]),
    ...product.photometricBadges.flatMap((badge) => [badge.title, badge.detail]),
    ...(product.orderingCodes ?? []).flatMap((code) => [code.label, code.code, code.meaning]),
    ...(product.modelVariants ?? []).flatMap((variant) => [variant.code, variant.name])
  ].join(' ')
}));

const searchEntries = [...pageEntries, ...productEntries];

export function SiteSearch({ isOpen, onClose, onToggle }: SiteSearchProps) {
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];

    return searchEntries
      .filter((entry) => {
        const text = `${entry.title} ${entry.searchText}`.toLowerCase();
        return terms.every((term) => text.includes(term));
      })
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !rootRef.current?.contains(target)) onClose();
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [isOpen, onClose]);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (results[0]) window.location.href = results[0].href;
  };

  return (
    <div className={`site-search${isOpen ? ' open' : ''}`} ref={rootRef}>
      <button
        className="site-search-toggle"
        type="button"
        aria-label={isOpen ? 'Close search' : 'Open search'}
        aria-expanded={isOpen}
        aria-controls="site-search-panel"
        onClick={onToggle}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
      </button>
      <div className="site-search-panel" id="site-search-panel" hidden={!isOpen}>
        <form className="site-search-form" role="search" onSubmit={submitSearch}>
          <label className="visually-hidden" htmlFor="site-search-input">
            Search products and pages
          </label>
          <input
            autoComplete="off"
            id="site-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, pages, standards..."
          />
          <button type="submit" disabled={results.length === 0} aria-label="View first result">
            Search
          </button>
        </form>
        <div className="site-search-results" aria-live="polite">
          {query.trim() === '' ? (
            <p className="site-search-message">
              Search product names, specifications, standards or site pages.
            </p>
          ) : results.length > 0 ? (
            results.map((result) => (
              <a
                className="site-search-result"
                href={result.href}
                key={`${result.category}-${result.href}`}
                onClick={onClose}
              >
                <span>{result.category}</span>
                <strong>{result.title}</strong>
              </a>
            ))
          ) : (
            <p className="site-search-message">
              No matches found. Try a product name, model or standard.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
