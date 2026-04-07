import { Card } from './ui/card';

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <Card className="p-6 text-center border border-border">
      <p className="text-3xl font-bold text-primary mb-2">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </Card>
  );
}

export function CoverageSection() {
  return (
    <section id="coverage" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Florida Map Placeholder */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-full aspect-square bg-gradient-to-b from-primary/10 to-primary/5 rounded-lg flex items-center justify-center border border-border">
              <div className="text-center">
                <p className="text-4xl font-bold text-primary mb-2">FL</p>
                <p className="text-lg font-semibold text-foreground">Serving all 67</p>
                <p className="text-lg font-semibold text-foreground">Florida Counties</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4">
            <StatCard value="500+" label="Work Orders Completed" />
            <StatCard value="48hr" label="Average Response Time" />
            <StatCard value="99%" label="PPW Compliance Score" />
          </div>
        </div>
      </div>
    </section>
  );
}
