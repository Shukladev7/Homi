import { navLinks } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Brand */}
        <div className="mb-8">
          <span className="text-xl font-semibold text-white">HomiLearn</span>
          <p className="mt-2 text-sm text-[#a1a1aa] max-w-md">
            An AI learning companion for Classes VI–XII. Built for NCERT, Gujarat Board and ICSE.
          </p>
        </div>

        {/* Navigation links */}
        <nav aria-label="Footer navigation" className="mb-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex items-center min-h-[44px] text-sm text-[#a1a1aa] hover:text-white transition-colors md:min-h-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1] rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/5">
          <p className="text-sm text-[#a1a1aa]">
            © {currentYear} HomiLearn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
