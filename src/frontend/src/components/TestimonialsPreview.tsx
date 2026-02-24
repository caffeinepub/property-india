import { useGetTestimonials } from '../hooks/useQueries';
import TestimonialCard from './TestimonialCard';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

export default function TestimonialsPreview() {
  const { data: testimonials, isLoading } = useGetTestimonials();
  const navigate = useNavigate();

  const previewTestimonials = testimonials?.slice(0, 3) || [];

  if (isLoading) {
    return null;
  }

  if (previewTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from satisfied property buyers and sellers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {previewTestimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>

        <div className="text-center">
          <Button onClick={() => navigate({ to: '/testimonials' })} variant="outline" size="lg">
            View All Testimonials
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
