export function HowItWorks() {
  const steps = [
    { number: '1', title: 'Work Order Assigned via PPW' },
    { number: '2', title: 'Vendor Dispatched & Confirmed' },
    { number: '3', title: 'Field Work Completed with Photos' },
    { number: '4', title: 'Completion Submitted in PPW' },
    { number: '5', title: 'Invoice & Close-Out' },
  ];

  return (
    <section id="how-it-works" className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">Our Workflow</h2>

        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max md:min-w-0 md:gap-6 justify-center">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-3 md:gap-4">
                {/* Step Circle */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary text-white font-bold text-lg md:text-xl flex items-center justify-center flex-shrink-0">
                    {step.number}
                  </div>
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block w-1 h-12 bg-muted mt-2" />
                  )}
                </div>

                {/* Step Title */}
                <div className="pt-2 md:pt-3 flex-1 md:flex-none md:w-32">
                  <p className="text-sm font-semibold text-foreground text-balance">{step.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
