import { useState } from 'react';
import { useGetTestimonials, useAddTestimonial } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import TestimonialCard from '../components/TestimonialCard';
import { toast } from 'sonner';

export default function AdminTestimonials() {
  const { data: testimonials, isLoading } = useGetTestimonials();
  const addTestimonialMutation = useAddTestimonial();

  const [formData, setFormData] = useState({
    name: '',
    rating: '5',
    reviewText: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addTestimonialMutation.mutateAsync({
        name: formData.name,
        rating: BigInt(formData.rating),
        reviewText: formData.reviewText,
        profileImage: null,
      });
      toast.success('Testimonial added successfully!');
      setFormData({ name: '', rating: '5', reviewText: '' });
    } catch (error) {
      toast.error('Failed to add testimonial');
    }
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-8">Manage Testimonials</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Add New Testimonial</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Client Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rating">Rating (1-5)</Label>
                    <Input
                      id="rating"
                      type="number"
                      min="1"
                      max="5"
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reviewText">Review</Label>
                    <Textarea
                      id="reviewText"
                      rows={4}
                      value={formData.reviewText}
                      onChange={(e) => setFormData({ ...formData, reviewText: e.target.value })}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={addTestimonialMutation.isPending}
                  >
                    {addTestimonialMutation.isPending ? 'Adding...' : 'Add Testimonial'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Testimonials List */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-6">All Testimonials</h2>
            {isLoading ? (
              <p className="text-muted-foreground">Loading testimonials...</p>
            ) : testimonials && testimonials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((testimonial, index) => (
                  <TestimonialCard key={index} testimonial={testimonial} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No testimonials yet. Add your first one!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
