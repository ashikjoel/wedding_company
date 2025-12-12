export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 pb-12 border-b border-gray-800">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="text-lg font-bold text-white">Elegance Events</span>
            </div>
            <p className="text-sm text-gray-400">
              Creating unforgettable wedding experiences with style, elegance, and attention to
              every detail.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#hero" className="hover:text-rose-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-rose-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-rose-400 transition-colors">
                  Packages
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-rose-400 transition-colors">
                  Portfolio
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-rose-400 transition-colors">
                  Wedding Planning
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-rose-400 transition-colors">
                  Design & Decoration
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-rose-400 transition-colors">
                  Photography & Video
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-rose-400 transition-colors">
                  Catering
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:hello@eleganceevents.com" className="hover:text-rose-400 transition-colors">
                  hello@eleganceevents.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-rose-400 transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li>123 Wedding Avenue</li>
              <li>Celebration City, ST 12345</li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {currentYear} Elegance Events. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-rose-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-rose-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-rose-400 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
