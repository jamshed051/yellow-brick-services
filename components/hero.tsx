import { Button } from './ui/button';

export function Hero() {
  return (
    <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary to-primary/90 text-white relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.1)_75%,rgba(255,255,255,0.1))] bg-[length:40px_40px]" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
          Florida&apos;s Trusted Field Service Contractor for Mortgage Servicers & Asset Managers
        </h1>
        <p className="text-lg sm:text-xl text-white/90 text-balance mb-10 max-w-2xl mx-auto">
          Property preservation, maintenance, inspections, and repairs — managed through PPW with full photo documentation and compliance reporting.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white font-semibold"
          >
            Get a Quote
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 font-semibold"
          >
            Become a Vendor
          </Button>
        </div>
      </div>
    </section>
  );
}
