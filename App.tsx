import { SiteHeader } from './SiteHeader';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { PromotionsSection } from './PromotionsSection';
import { GallerySection } from './GallerySection';
import { MenuSection } from './MenuSection';
import { ReviewsSection } from './ReviewsSection';
import { LocationSection } from './LocationSection';
import { InfoFooter } from './InfoFooter';

export default function App() {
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
        <ReviewsSection />
        <LocationSection />
      </main>
      <InfoFooter />
    </>
  );
}
