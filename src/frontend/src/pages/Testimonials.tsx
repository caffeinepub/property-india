import { useGetTestimonials } from '../hooks/useQueries';
import TestimonialCard from '../components/TestimonialCard';

export default function Testimonials() {
  const { data: testimonials, isLoading } = useGetTestimonials();

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Client Testimonials</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Read what our satisfied clients have to say about their experience with Property India
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">Loading testimonials...</p>
          </div>
        ) : testimonials && testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No testimonials available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
