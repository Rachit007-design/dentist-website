import { MapPin, Phone, Clock, Mail } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Treatments", href: "#treatments" },
    { label: "Our Doctors", href: "#doctors" },
    { label: "Why Choose Us", href: "#stats" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  const services = [
    "Root Canal Treatment",
    "Dental Implants",
    "Laser Dentistry",
    "Smile Makeover",
    "Invisible Braces",
    "Ceramic Crowns",
    "Pediatric Dentistry",
    "Oral Surgery",
  ];

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 3.69 1.97 6.91 4.91 8.62l1.59-4.88A4 4 0 0 1 12 8a4 4 0 0 1 3.5 5.74l1.59 4.88C20.03 18.91 22 15.69 22 12c0-5.52-4.48-10-10-10z" />
                </svg>
              </div>
              <div className="leading-none">
                <div className="font-display text-sm font-bold text-primary-foreground tracking-tight">Dr. Gupta</div>
                <div className="text-[9px] text-primary-foreground/50 font-medium tracking-wide uppercase">Superspecialized Dentistry</div>
              </div>
            </div>
            <p className="text-primary-foreground/55 text-sm leading-relaxed mb-5">
              Meerut's most trusted superspecialized dental clinic. Evidence-based care, cutting-edge technology, zero compromise on comfort.
            </p>
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3.5 h-3.5 text-gold fill-gold" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ))}
              <span className="text-xs text-primary-foreground/45 ml-1">5.0 · 891 reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-accent text-sm mb-4 tracking-wide uppercase">Navigation</h4>
            <div className="space-y-2.5">
              {quickLinks.map((l) => (
                <a key={l.label} href={l.href} className="block text-sm text-primary-foreground/55 hover:text-accent transition-colors duration-200">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-accent text-sm mb-4 tracking-wide uppercase">Services</h4>
            <div className="space-y-2.5">
              {services.map((s) => (
                <div key={s} className="text-sm text-primary-foreground/55">{s}</div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-accent text-sm mb-4 tracking-wide uppercase">Contact & Hours</h4>
            <div className="space-y-4 text-sm text-primary-foreground/55 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" strokeWidth={1.5} />
                <p>G-25, Shri Shyam Tower,<br />Pallav Puram Phase 2, Modipuram,<br />Meerut — 250 110<br /><span className="text-primary-foreground/35 text-xs">Behind SBI Bank</span></p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
                <a href="tel:+919897777671" className="hover:text-accent transition-colors">+91 98977 77671</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
                <a href="mailto:info@guptasdental.com" className="hover:text-accent transition-colors">info@guptasdental.com</a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" strokeWidth={1.5} />
                <div>
                  <p>Mon – Sat: 10:00 AM – 8:00 PM</p>
                  <p>Sunday: By Appointment Only</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-accent/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/35">
          <p>© {new Date().getFullYear()} Dr. Gupta Superspecialized Dentistry. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
