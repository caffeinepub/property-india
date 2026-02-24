import { useState } from 'react';
import { useGetAllBranches } from '../hooks/useQueries';
import LocationCard from '../components/LocationCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function Locations() {
  const { data: branches, isLoading } = useGetAllBranches();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBranches = branches?.filter((branch) =>
    branch.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Our Locations</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            We serve clients across major cities in India. Find our office nearest to you.
          </p>

          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">Loading locations...</p>
          </div>
        ) : filteredBranches && filteredBranches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBranches.map((branch, index) => (
              <LocationCard key={index} branch={branch} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">
              {searchQuery ? 'No locations found matching your search.' : 'No locations available yet.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
