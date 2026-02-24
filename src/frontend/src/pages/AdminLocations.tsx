import { useState } from 'react';
import { useGetAllBranches, useAddBranch } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import LocationCard from '../components/LocationCard';
import { toast } from 'sonner';

export default function AdminLocations() {
  const { data: branches, isLoading } = useGetAllBranches();
  const addBranchMutation = useAddBranch();

  const [formData, setFormData] = useState({
    city: '',
    address: '',
    contactInfo: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addBranchMutation.mutateAsync({
        city: formData.city,
        address: formData.address,
        contactInfo: formData.contactInfo,
      });
      toast.success('Location added successfully!');
      setFormData({ city: '', address: '', contactInfo: '' });
    } catch (error) {
      toast.error('Failed to add location');
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">Manage Locations</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Add New Location</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g., Mumbai"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      rows={3}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Full office address"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactInfo">Contact Info</Label>
                    <Input
                      id="contactInfo"
                      value={formData.contactInfo}
                      onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                      placeholder="Phone number"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={addBranchMutation.isPending}
                  >
                    {addBranchMutation.isPending ? 'Adding...' : 'Add Location'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Locations List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-6">All Locations</h2>
            {isLoading ? (
              <p className="text-muted-foreground">Loading locations...</p>
            ) : branches && branches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {branches.map((branch, index) => (
                  <LocationCard key={index} branch={branch} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No locations yet. Add your first one!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
