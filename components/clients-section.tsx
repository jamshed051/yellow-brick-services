export function ClientsSection() {
  const clients = [
    'Safeguard Properties',
    'MCS',
    'AssetShield / ServiceLink',
    'Cyprexx',
    'Carrington',
    'First Allegiance',
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">Clients We Work With</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-muted border border-border rounded-lg hover:border-primary hover:bg-muted/50 transition-all"
            >
              <p className="text-sm font-medium text-foreground text-center text-balance">{client}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
