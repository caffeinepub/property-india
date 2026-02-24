import { PropertyListing } from '../backend';
import PropertyCard from './PropertyCard';

interface PropertyGridProps {
  properties: PropertyListing[];
}

export default function PropertyGrid({ properties }: PropertyGridProps) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-muted-foreground">No properties found matching your criteria.</p>
        <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property) => (
        <PropertyCard key={Number(property.id)} property={property} />
      ))}
    </div>
  );
}
