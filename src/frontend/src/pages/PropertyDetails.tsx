import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetPropertyListing } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, MapPin, Bed, Bath, Square, Share2 } from 'lucide-react';
import { getPropertyImage } from '../utils/imageHelpers';
import { toast } from 'sonner';

export default function PropertyDetails() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const { data: property, isLoading } = useGetPropertyListing(BigInt(id));

  const formatPrice = (price: bigint) => {
    const priceNum = Number(price);
    if (priceNum >= 10000000) {
      return `₹${(priceNum / 10000000).toFixed(2)} Crore`;
    } else if (priceNum >= 100000) {
      return `₹${(priceNum / 100000).toFixed(2)} Lakh`;
    }
    return `₹${priceNum.toLocaleString('en-IN')}`;
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: `Check out this property: ${property?.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-lg text-muted-foreground">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-lg text-muted-foreground">Property not found</p>
        </div>
      </div>
    );
  }

  const imageUrl = getPropertyImage(property);

  return (
    <div className="py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/properties' })}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Properties
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt={property.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/assets/generated/featured-villa.dim_800x600.png';
                }}
              />
              <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                {property.propertyType === 'residential' ? 'Residential' : 'Commercial'}
              </Badge>
            </div>

            {/* Property Info */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-4">{property.title}</h1>
              <div className="flex items-center text-muted-foreground mb-6">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="text-lg">{property.location}</span>
              </div>

              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Bed className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{Number(property.bedrooms)} Bedrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{Number(property.bathrooms)} Bathrooms</span>
                </div>
                <div className="flex items-center gap-2">
                  <Square className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{Number(property.squareFootage)} sqft</span>
                </div>
              </div>

              <div className="prose max-w-none">
                <h2 className="text-2xl font-semibold mb-3">Description</h2>
                <p className="text-muted-foreground leading-relaxed">{property.description}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price Card */}
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-sm text-muted-foreground mb-2">Price</p>
                <p className="text-3xl font-bold text-primary mb-6">{formatPrice(property.price)}</p>
                <div className="space-y-3">
                  <Button className="w-full" size="lg">
                    Schedule a Visit
                  </Button>
                  <Button variant="outline" className="w-full" size="lg" onClick={handleShare}>
                    <Share2 className="mr-2 h-4 w-4" />
                    Share Property
                  </Button>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-muted/30 rounded-lg p-6">
                <h3 className="font-semibold mb-4">Interested in this property?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Contact us for more information or to schedule a viewing.
                </p>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Phone: +91 98765 43210</p>
                  <p className="font-medium">Email: info@propertyindia.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
