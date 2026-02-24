import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import { PropertyListing } from '../backend';
import { useNavigate } from '@tanstack/react-router';
import { getPropertyImage } from '../utils/imageHelpers';

interface PropertyCardProps {
  property: PropertyListing;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const navigate = useNavigate();
  const imageUrl = getPropertyImage(property);

  const formatPrice = (price: bigint) => {
    const priceNum = Number(price);
    if (priceNum >= 10000000) {
      return `₹${(priceNum / 10000000).toFixed(2)} Cr`;
    } else if (priceNum >= 100000) {
      return `₹${(priceNum / 100000).toFixed(2)} Lac`;
    }
    return `₹${priceNum.toLocaleString('en-IN')}`;
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.currentTarget.src = '/assets/generated/featured-villa.dim_800x600.png';
          }}
        />
        <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
          {property.propertyType === 'residential' ? 'Residential' : 'Commercial'}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="text-xl font-semibold mb-2 line-clamp-1">{property.title}</h3>
        <div className="flex items-center text-muted-foreground mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        <p className="text-2xl font-bold text-primary mb-4">{formatPrice(property.price)}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            <span>{Number(property.bedrooms)} Beds</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" />
            <span>{Number(property.bathrooms)} Baths</span>
          </div>
          <div className="flex items-center">
            <Square className="h-4 w-4 mr-1" />
            <span>{Number(property.squareFootage)} sqft</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={() => navigate({ to: `/properties/${property.id}` })}
          className="w-full"
          variant="outline"
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
