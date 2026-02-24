import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Testimonial } from '../backend';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const renderStars = (rating: bigint) => {
    const ratingNum = Number(rating);
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-5 w-5 ${
              i < ratingNum ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground/30'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="mb-4">{renderStars(testimonial.rating)}</div>
        <p className="text-muted-foreground mb-6 italic">"{testimonial.reviewText}"</p>
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-lg">
            {testimonial.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">Verified Client</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
