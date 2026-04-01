import { Instagram, Facebook, Twitter, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-dark text-dark-foreground py-16">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
        {/* Brand */}
        <div>
          <h3 className="font-heading text-2xl font-bold mb-4">
            <span className="text-gold">Royal</span> Breeze
          </h3>
          <p className="text-dark-foreground/60 font-body text-sm leading-relaxed">
            Your favorite destination for fresh juices, snacks, burgers, and the best chai in Kuthambakkam.
          </p>
          <div className="flex gap-4 mt-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full border border-dark-foreground/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-gold-foreground transition-all duration-300"
                aria-label="Social media"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-3">
            {["Home", "Menu", "Gallery", "About", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="text-dark-foreground/60 hover:text-gold font-body text-sm transition-colors duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4">Visit Us</h4>
          <div className="space-y-3 text-dark-foreground/60 font-body text-sm">
            <p className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-0.5 flex-shrink-0" />
              Kuthambakkam, Chennai, Tamil Nadu
            </p>
            <p>Mon – Sun: 9:00 AM – 11:00 PM</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-foreground/10 mt-12 pt-8 text-center">
        <p className="text-dark-foreground/40 font-body text-xs uppercase tracking-wider">
          © 2026 Royal Breeze. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
