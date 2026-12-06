import { SiteHeader } from '../components/layout/SiteHeader';
import { HeroSection } from '../features/hero/HeroSection';
import { AboutSection } from '../features/about/AboutSection';
import { PromotionsSection } from '../features/promotions/PromotionsSection';
import { GallerySection } from '../features/gallery/GallerySection';
import { MenuSection } from '../features/menu/MenuSection';
import { ReviewsSection } from '../features/reviews/ReviewsSection';
import { LocationSection } from '../features/location/LocationSection';
import { InfoFooter } from '../features/footer/InfoFooter';
import { CmsProvider, useCms } from '../integrations/google-sheets/CmsProvider';

function AppContent() {
  const { data } = useCms();

  return (
    <>
      <a className="skip-link" href="#content">Перейти к содержимому</a>
      <SiteHeader />
      <main id="content">
        <HeroSection />
        <AboutSection />
        <PromotionsSection />
        <GallerySection />
        <MenuSection />
        {data?.settings.show_reviews !== false && <ReviewsSection />}
        <LocationSection />
      </main>
      <InfoFooter />
    </>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <AppContent />
    </CmsProvider>
  );
}
