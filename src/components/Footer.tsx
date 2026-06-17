import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-warm-brown text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-display font-bold mb-4">Mufasa Food</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Fresh flavors, thoughtful service, and a warm dining experience for every guest.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Menu", "About", "Reviews", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={`/${link.toLowerCase()}`}
                  className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Reach Us</h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/80">
              <a href="mailto:contact@mufasafood.com" className="flex items-center gap-2 hover:text-primary-foreground">
                <Mail className="h-4 w-4" /> contact@mufasafood.com
              </a>
              <a href="tel:+15552345678" className="flex items-center gap-2 hover:text-primary-foreground">
                <Phone className="h-4 w-4" /> +1 (555) 234-5678
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" /> 123 Culinary Avenue, Food District, New York, NY 10001
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> Monday – Friday · 9:00 AM – 6:00 PM
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} Mufasa Food. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
