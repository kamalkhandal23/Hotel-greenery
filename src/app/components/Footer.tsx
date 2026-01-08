import { Mountain, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="w-7 h-7" />
              <span className="text-lg" style={{ fontWeight: 600 }}>Hotel Greenery View</span>
            </div>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Experience the beauty of Gangtok's mountains with premium comfort and hospitality.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Rooms', 'About Us', 'Gallery', 'Contact'].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(link.toLowerCase().replace(' ', ''))}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Mountain View Rooms</li>
              <li>Free Wi-Fi</li>
              <li>Restaurant & Dining</li>
              <li>Room Service</li>
              <li>Tour Assistance</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600 }}>Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 text-primary-foreground/80">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>MG Marg, Gangtok, Sikkim 737101</span>
              </li>
              <li className="flex gap-2 text-primary-foreground/80">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-2 text-primary-foreground/80">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>info@hotelgreeneryview.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} Hotel Greenery View. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
