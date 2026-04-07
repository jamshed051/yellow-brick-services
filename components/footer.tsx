export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Prestige Field Services LLC</h3>
            <p className="text-sm text-white/80 mb-3">
              Licensed • Insured • PPW-Powered
            </p>
            <p className="text-xs text-white/70">
              FL License Number: FS-2024-001
            </p>
            <p className="text-xs text-white/70 mt-2">
              Proudly serving Florida since 2022
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#services" className="hover:text-white transition">
                  Property Preservation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition">
                  Maintenance & Repairs
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition">
                  Inspections & Reports
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition">
                  Emergency Services
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <a href="#" className="hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="#vendors" className="hover:text-white transition">
                  Vendor Portal
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Compliance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  PPW Information
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <p>Prestige Field Services LLC</p>
              </li>
              <li>
                <a href="tel:+18005551234" className="hover:text-white transition">
                  (800) 555-1234
                </a>
              </li>
              <li>
                <a href="mailto:info@prestigeservices.com" className="hover:text-white transition break-all">
                  info@prestigeservices.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 pt-8 text-center">
        <p className="text-xs text-white/70">
          &copy; {currentYear} Prestige Field Services LLC. All rights reserved. | FL License Number: FS-2024-001 | All work managed through PPW
        </p>
      </div>
    </footer>
  );
}
