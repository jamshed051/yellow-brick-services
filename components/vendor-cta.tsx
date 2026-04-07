import { VendorForm } from './vendor-form';

export function VendorCTA() {
  return (
    <section id="vendors" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-[#1D6B3A] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Are You a Field Technician in Florida?</h2>
            <p className="text-lg text-white/90 text-balance mb-6">
              Join our vendor network. Receive consistent work orders, fast pay, and full PPW onboarding support.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">✓</span>
                <span className="text-white/90">Consistent work orders across all 67 Florida counties</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">✓</span>
                <span className="text-white/90">Fast payment processing & dedicated support</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-accent font-bold mt-1">✓</span>
                <span className="text-white/90">Full PPW system integration & training included</span>
              </div>
            </div>
          </div>

          <div>
            <VendorForm />
          </div>
        </div>
      </div>
    </section>
  );
}
