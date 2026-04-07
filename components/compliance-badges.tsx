import { Badge } from './ui/badge';
import { CheckCircle2 } from 'lucide-react';

export function ComplianceBadges() {
  const badges = [
    'PPW Certified',
    'Insured $1M/$2M',
    "E&O Coverage",
    'OSHA Compliant',
    'Background Checked Vendors',
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3 justify-center">
          {badges.map((badge, index) => (
            <div key={index} className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <Badge variant="outline" className="border-green-600 text-green-700 bg-green-50">
                {badge}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
