interface NavProps {
  onNavClick?: (href: string) => void;
}

export default function Navigation({ onNavClick }: NavProps) {
  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Packages', href: '#packages' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-white/20"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom">
        <div className="flex items-center justify-between px-4 py-4 md:px-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="text-xl font-bold text-gray-900 hidden sm:inline">
              Elegance Events
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="flex items-center gap-1 md:gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="px-3 py-2 md:px-4 md:py-2 text-sm md:text-base font-medium text-gray-700 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors duration-300"
                  onClick={() => onNavClick?.(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href="#contact"
            className="btn-primary btn-small ml-2 md:ml-4"
            onClick={() => onNavClick?.('#contact')}
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}
