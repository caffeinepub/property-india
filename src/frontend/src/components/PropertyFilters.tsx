import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { PropertyType } from '../backend';
import { X } from 'lucide-react';

interface PropertyFiltersProps {
  propertyType: PropertyType | null;
  bedrooms: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  onPropertyTypeChange: (value: PropertyType | null) => void;
  onBedroomsChange: (value: number | null) => void;
  onMinPriceChange: (value: number | null) => void;
  onMaxPriceChange: (value: number | null) => void;
  onClearFilters: () => void;
}

export default function PropertyFilters({
  propertyType,
  bedrooms,
  minPrice,
  maxPrice,
  onPropertyTypeChange,
  onBedroomsChange,
  onMinPriceChange,
  onMaxPriceChange,
  onClearFilters,
}: PropertyFiltersProps) {
  const hasActiveFilters = propertyType || bedrooms || minPrice || maxPrice;

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Property Type</Label>
          <Select
            value={propertyType || 'all'}
            onValueChange={(value) =>
              onPropertyTypeChange(value === 'all' ? null : (value as PropertyType))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="residential">Residential</SelectItem>
              <SelectItem value="commercial">Commercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Bedrooms</Label>
          <Select
            value={bedrooms?.toString() || 'all'}
            onValueChange={(value) => onBedroomsChange(value === 'all' ? null : parseInt(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any</SelectItem>
              <SelectItem value="1">1 Bedroom</SelectItem>
              <SelectItem value="2">2 Bedrooms</SelectItem>
              <SelectItem value="3">3 Bedrooms</SelectItem>
              <SelectItem value="4">4+ Bedrooms</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Min Price</Label>
          <Select
            value={minPrice?.toString() || 'all'}
            onValueChange={(value) => onMinPriceChange(value === 'all' ? null : parseInt(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="No Min" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">No Min</SelectItem>
              <SelectItem value="1000000">₹10 Lac</SelectItem>
              <SelectItem value="2500000">₹25 Lac</SelectItem>
              <SelectItem value="5000000">₹50 Lac</SelectItem>
              <SelectItem value="10000000">₹1 Cr</SelectItem>
              <SelectItem value="50000000">₹5 Cr</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Max Price</Label>
          <Select
            value={maxPrice?.toString() || 'all'}
            onValueChange={(value) => onMaxPriceChange(value === 'all' ? null : parseInt(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="No Max" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">No Max</SelectItem>
              <SelectItem value="5000000">₹50 Lac</SelectItem>
              <SelectItem value="10000000">₹1 Cr</SelectItem>
              <SelectItem value="50000000">₹5 Cr</SelectItem>
              <SelectItem value="100000000">₹10 Cr</SelectItem>
              <SelectItem value="500000000">₹50 Cr</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
