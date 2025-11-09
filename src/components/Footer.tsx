import { Link } from 'react-router-dom';
import { Heart, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-tertiary text-tertiary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">GrameenKala</h3>
            <p className="text-sm opacity-90">
              Connecting talented rural artisans with global markets, fostering sustainable livelihoods.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/artisans" className="hover:text-secondary transition-colors">Artisans</Link></li>
              <li><Link to="/skills" className="hover:text-secondary transition-colors">Skills</Link></li>
              <li><Link to="/marketplace" className="hover:text-secondary transition-colors">Marketplace</Link></li>
              <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
            </ul>
          </div>

          {/* Our Values */}
          <div>
            <h4 className="font-semibold mb-4">Our Values</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Heart size={14} /> Fair Trade
              </li>
              <li className="flex items-center gap-2">
                <Heart size={14} /> Sustainability
              </li>
              <li className="flex items-center gap-2">
                <Heart size={14} /> Cultural Heritage
              </li>
              <li className="flex items-center gap-2">
                <Heart size={14} /> Ethical Sourcing
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>AKGEC, Ghaziabad, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>hello@grameenkala.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 XXXXX XXXXX</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-tertiary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p>© 2025 GrameenKala by CodeBrigade. All rights reserved.</p>
          <p className="mt-2 opacity-75">Made with ❤️ for Rural Artisans of India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
