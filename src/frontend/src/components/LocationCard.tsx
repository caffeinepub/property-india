import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Branch } from '../backend';
import { getLocationImage } from '../utils/imageHelpers';

interface LocationCardProps {
  branch: Branch;
}

export default function LocationCard({ branch }: LocationCardProps) {
  const imageUrl = getLocationImage(branch.city);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-40 overflow-hidden">
        <img
          src={imageUrl}
          alt={branch.city}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = '/assets/generated/location-mumbai.dim_400x300.png';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <h3 className="absolute bottom-3 left-4 text-xl font-bold text-white">{branch.city}</h3>
      </div>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-muted-foreground">{branch.address}</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-primary flex-shrink-0" />
          <p className="text-muted-foreground">{branch.contactInfo}</p>
        </div>
      </CardContent>
    </Card>
  );
}
