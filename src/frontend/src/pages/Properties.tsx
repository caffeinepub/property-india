import { useState, useEffect } from 'react';
import { useSearch } from '@tanstack/react-router';
import PropertyGrid from '../components/PropertyGrid';
import PropertySearchBar from '../components/PropertySearchBar';
import PropertyFilters from '../components/PropertyFilters';
import { useSearchProperties } from '../hooks/useQueries';
import { PropertyType } from '../backend';

export default function Properties() {
  const searchParams = useSearch({ strict: false }) as { location?: string };
  const [location, setLocation] = useState(searchParams.location || '');
  const [propertyType, setPropertyType] = useState<PropertyType | null>(null);
  const [bedrooms, setBedrooms] = useState<number | null>(null);
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const { data: properties, isLoading } = useSearchProperties(
    location || null,
    propertyType,
    minPrice ? BigInt(minPrice) : null,
    maxPrice ? BigInt(maxPrice) : null,
    bedrooms ? BigInt(bedrooms) : null
  );

  useEffect(() => {
    if (searchParams.location) {
      setLocation(searchParams.location);
    }
  }, [searchParams.location]);

  const handleClearFilters = () => {
    setPropertyType(null);
    setBedrooms(null);
    setMinPrice(null);
    setMaxPrice(null);
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Browse Properties</h1>
          <p className="text-lg text-muted-foreground">
            Discover your perfect property from our extensive collection
          </p>
        </div>

        <PropertyFilters
          propertyType={propertyType}
          bedrooms={bedrooms}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onPropertyTypeChange={setPropertyType}
          onBedroomsChange={setBedrooms}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          onClearFilters={handleClearFilters}
        />

        {isLoading ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">Loading properties...</p>
          </div>
        ) : (
          <PropertyGrid properties={properties || []} />
        )}
      </div>
    </div>
  );
}
