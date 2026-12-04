import { useEffect } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { isProductId, products } from './data/products';
import {
  AboutPage,
  CertificationsPage,
  ClientResourcesPage,
  ContactPage,
  HomePage,
  LanguagePage,
  LoginPage,
  NotFoundPage,
  ProductsPage,
  ServicesPage,
  SolutionsPage
} from './pages/CorporatePages';
import { ProductPage } from './pages/ProductPage';

export function App() {
  const page = document.body.dataset.page;
  const productId = document.body.dataset.product;
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const product = isProductId(productId) ? products[productId] : undefined;

  useEffect(() => {
    if (!product) return;
    document.title = product.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = product.description;
  }, [product]);

  let pageContent;
  if (page === 'home') pageContent = <HomePage />;
  else if (page === 'about') pageContent = <AboutPage />;
  else if (page === 'products') pageContent = <ProductsPage />;
  else if (page === 'resources') pageContent = <ClientResourcesPage />;
  else if (page === 'language') pageContent = <LanguagePage />;
  else if (page === 'login') pageContent = <LoginPage />;
  else if (page === 'solutions') pageContent = <SolutionsPage />;
  else if (page === 'services') pageContent = <ServicesPage />;
  else if (page === 'certifications') pageContent = <CertificationsPage />;
  else if (page === 'contact') pageContent = <ContactPage />;
  else if (page === 'product' && product) pageContent = <ProductPage product={product} />;
  else pageContent = <NotFoundPage />;

  return (
    <>
      <SiteHeader currentPage={currentPage} />
      {pageContent}
      <SiteFooter />
    </>
  );
}
