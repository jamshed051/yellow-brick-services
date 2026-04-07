import { Card } from './ui/card';
import { Home, Trees, Wrench, Camera, Building2, AlertTriangle } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <Card className="p-6 border border-border hover:border-primary hover:shadow-lg transition-all">
      <div className="flex items-start gap-4">
        <div className="text-primary mt-1">{icon}</div>
        <div>
          <h3 className="font-semibold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </Card>
  );
}

export function ServicesSection() {
  const services = [
    {
      icon: <Home className="w-6 h-6" />,
      title: 'Property Preservation',
      description: 'Winterizations, securing, debris removal',
    },
    {
      icon: <Trees className="w-6 h-6" />,
      title: 'Lawn & Exterior Maintenance',
      description: 'Cuts, initial cleanups, snow/ice seasonal',
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: 'Repairs & Rehab',
      description: 'Interior/exterior repairs, board-ups, roof tarps',
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: 'Inspections & Reports',
      description: 'Occupancy checks, condition reports, photo documentation',
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'REO Property Management',
      description: 'Utility activation, lock changes, eviction support',
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: 'Emergency Services',
      description: '24–48hr response, hazmat coordination, storm damage',
    },
  ];

  return (
    <section id="services" className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">What We Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
