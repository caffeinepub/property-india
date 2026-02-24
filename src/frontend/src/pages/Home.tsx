import HeroSection from '../components/HeroSection';
import FeaturedProperties from '../components/FeaturedProperties';
import TestimonialsPreview from '../components/TestimonialsPreview';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedProperties />
      <TestimonialsPreview />
      <ContactSection />
    </div>
  );
}
