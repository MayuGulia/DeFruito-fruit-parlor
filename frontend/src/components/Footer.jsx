import { Link } from 'react-router-dom';
import { InstagramLogo, WhatsappLogo, Phone, MapPin, Clock } from '@phosphor-icons/react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A3B2C] text-[#FDFBF7]" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl md:text-3xl font-semibold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Da Fruito
            </h3>
            <p className="text-[#D4AF37] text-sm font-medium mb-4">East Delhi's Sweetest Corner</p>
            <p className="text-[#FDFBF7]/70 text-sm leading-relaxed">
              Freshness in every sip. Nature in every bite.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/da.fruito"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#FDFBF7]/10 flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                data-testid="footer-instagram"
                aria-label="Instagram"
              >
                <InstagramLogo size={20} weight="fill" />
              </a>
              <a
                href="https://wa.me/919999571158"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#FDFBF7]/10 flex items-center justify-center hover:bg-[#25D366] transition-colors"
                data-testid="footer-whatsapp"
                aria-label="WhatsApp"
              >
                <WhatsappLogo size={20} weight="fill" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-6">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors text-sm">Home</Link>
              <Link to="/menu" className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors text-sm">Our Menu</Link>
              <Link to="/gifting" className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors text-sm">Gifting Boutique</Link>
              <Link to="/gallery" className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors text-sm">Gallery</Link>
              <Link to="/about" className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors text-sm">About Us</Link>
              <Link to="/contact" className="text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors text-sm">Contact</Link>
            </nav>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-6">Locations</h4>
            <div className="space-y-6">
              <div>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin size={18} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Surajmal Vihar (Main)</p>
                    <p className="text-[#FDFBF7]/70 text-sm">B8, DDA Market, East Surajmal Vihar, Delhi 110092</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-2 mb-2">
                  <MapPin size={18} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Rohini</p>
                    <p className="text-[#FDFBF7]/70 text-sm">Shop No. 21, Garg Trade Center, Rohini Sector-11, Delhi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#D4AF37] mb-6">Contact Us</h4>
            <div className="space-y-4">
              <a 
                href="tel:+919999571158" 
                className="flex items-center gap-3 text-[#FDFBF7]/70 hover:text-[#FDFBF7] transition-colors"
                data-testid="footer-phone"
              >
                <Phone size={18} className="text-[#D4AF37]" />
                <span className="text-sm">+91 9999571158</span>
              </a>
              <div className="flex items-center gap-3 text-[#FDFBF7]/70">
                <Clock size={18} className="text-[#D4AF37]" />
                <span className="text-sm">10:00 AM – 11:00 PM, All Days</span>
              </div>
              <div className="pt-4">
                <a
                  href="https://www.swiggy.com/city/delhi/da-fruito-shahdara-vivek-vihar-rest1148632"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#D4AF37] text-[#0A2E22] px-6 py-2.5 rounded-full text-sm font-medium hover:bg-[#C5A059] transition-colors"
                  data-testid="footer-swiggy-cta"
                >
                  Order on Swiggy
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#FDFBF7]/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#FDFBF7]/50 text-sm text-center md:text-left">
              © {currentYear} Da Fruito. All Rights Reserved. | B8, DDA Market, East Surajmal Vihar, Delhi 110092 | +91 9999571158
            </p>
            <div className="flex gap-6">
              <a
                href="https://www.justdial.com/Delhi/Da-Fruito-Near-Shikshak-Sadan-Laxmi-Nagar/011PXX11-XX11-250226191026-B6S8_BZDET"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FDFBF7]/50 hover:text-[#FDFBF7] text-sm transition-colors"
                data-testid="footer-justdial"
              >
                Reviews on Justdial
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
