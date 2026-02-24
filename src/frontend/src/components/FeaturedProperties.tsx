import { useGetAllProperties } from '../hooks/useQueries';
import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

export default function FeaturedProperties() {
  const { data: properties, isLoading } = useGetAllProperties();
  const navigate = useNavigate();

  const featuredProperties = properties?.slice(0, 3) || [];

  if (isLoading) {
    return (
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading properties...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Properties</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our handpicked selection of premium properties across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={Number(property.id)} property={property} />
          ))}
        </div>

        <div className="text-center">
          <Button onClick={() => navigate({ to: '/properties' })} size="lg">
            View All Properties
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
