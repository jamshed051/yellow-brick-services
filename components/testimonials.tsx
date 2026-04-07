import { Card } from './ui/card';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  quote: string;
  author: string;
  company: string;
  initials: string;
}

function TestimonialCard({ quote, author, company, initials }: TestimonialCardProps) {
  return (
    <Card className="p-8 border border-border">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-foreground mb-6 italic text-balance">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
          {initials}
        </div>
        <div>
          <p className="font-semibold text-foreground">{author}</p>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </div>
    </Card>
  );
}

export function Testimonials() {
  const testimonials = [
    {
      quote: 'Prestige Field Services consistently delivers exceptional turnaround times and attention to detail. Their PPW integration is seamless, and our national portfolio benefits significantly from their reliability.',
      author: 'Sarah Mitchell',
      company: 'National Servicer Partner',
      initials: 'SM',
    },
    {
      quote: 'As a field vendor, I appreciate the fast payment processing and consistent work orders. The support team is responsive and professional. It\'s been a pleasure working with Prestige.',
      author: 'James Rodriguez',
      company: 'Independent Contractor',
      initials: 'JR',
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
