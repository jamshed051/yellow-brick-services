import { CheckCircle2 } from 'lucide-react';

export function TrustBar() {
  const signals = [
    'PPW-Integrated Operations',
    'Fully Insured & Bonded',
    'HUD/FHA Compliant',
    'FNMA & VA Approved Scope',
    'FL Licensed Contractor',
  ];

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {signals.map((signal, index) => (
            <div key={index} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">{signal}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
