import { PropertyListing } from '../backend';

export function getPropertyImage(property: PropertyListing): string {
  // If property has images array with URLs, use the first one
  if (property.images && property.images.length > 0) {
    return property.images[0];
  }

  // Otherwise, use generated assets based on property type
  if (property.propertyType === 'commercial') {
    return '/assets/generated/commercial-office.dim_800x600.png';
  }

  // Default to villa for residential
  return '/assets/generated/featured-villa.dim_800x600.png';
}

export function getLocationImage(city: string): string {
  const cityLower = city.toLowerCase();

  if (cityLower.includes('mumbai')) {
    return '/assets/generated/location-mumbai.dim_400x300.png';
  } else if (cityLower.includes('delhi')) {
    return '/assets/generated/location-delhi.dim_400x300.png';
  } else if (cityLower.includes('bangalore') || cityLower.includes('bengaluru')) {
    return '/assets/generated/location-bangalore.dim_400x300.png';
  }

  // Default fallback
  return '/assets/generated/location-mumbai.dim_400x300.png';
}

export function handleImageError(e: React.SyntheticEvent<HTMLImageElement>, fallbackSrc: string) {
  e.currentTarget.src = fallbackSrc;
}
