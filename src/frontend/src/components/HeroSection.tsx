import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PropertySearchBar from './PropertySearchBar';

export default function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/hero-property.dim_1920x1080.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Find Your Dream Property Across India
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8">
            Discover the perfect residential or commercial space in major cities. Your journey to the ideal property starts here.
          </p>
          <PropertySearchBar />
        </div>
      </div>
    </section>
  );
}
