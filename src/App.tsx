import { useState } from 'react';
import { CookieConsent } from '@/components/CookieConsent';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { Preloader } from '@/components/Preloader';
import { useProducts } from '@/lib/productsStore';
import { useRoute } from '@/lib/router';
import { useDocumentMeta } from '@/lib/seo';
import { AboutPage } from '@/pages/AboutPage';
import { AdminPage } from '@/pages/AdminPage';
import { ContactPage } from '@/pages/ContactPage';
import { CustomSourcingPage } from '@/pages/CustomSourcingPage';
import { HomePage } from '@/pages/HomePage';
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { QualityLogisticsPage } from '@/pages/QualityLogisticsPage';
import { QuotePage } from '@/pages/QuotePage';
import { TermsPage } from '@/pages/TermsPage';

function App() {
  const { path, search } = useRoute();
  const [revealed, setRevealed] = useState(false);
  const { products } = useProducts();
  const selectedProduct = products.find(p => path === `/products/${p.id}`);

  useDocumentMeta(path);

  if (path === '/admin') {
    return <AdminPage />;
  }

  const renderPage = () => {
    if (path === '/') return <HomePage revealed={revealed} />;
    if (path === '/about') return <AboutPage />;
    if (path === '/products') return <ProductsPage />;
    if (selectedProduct) return <ProductDetailPage product={selectedProduct} />;
    if (path === '/sourcing') return <CustomSourcingPage />;
    if (path === '/quality') return <QualityLogisticsPage />;
    if (path === '/quote') return <QuotePage search={search} />;
    if (path === '/privacy-policy') return <PrivacyPolicyPage />;
    if (path === '/terms') return <TermsPage />;
    return <ContactPage search={search} />;
  };

  return (
    <>
      <Preloader onReveal={() => setRevealed(true)} />
      <Navbar path={path} revealed={path === '/' ? revealed : true} />
      <main key={path} className="animate-[page-enter_0.45s_cubic-bezier(0.22,1,0.36,1)_both]">
        {renderPage()}
      </main>
      <Footer />
      <FloatingWhatsApp visible={path === '/' ? revealed : true} />
      <CookieConsent />
    </>
  );
}

export default App;
