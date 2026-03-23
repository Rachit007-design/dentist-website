import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Treatments", href: "#treatments" },
    { label: "Our Doctors", href: "#doctors" },
    { label: "Why Us", href: "#stats" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Floating pill container — inspired by rachit.pro tubelight navbar style */}
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "max-w-5xl mt-4 px-2"
            : "max-w-full mt-0 px-0"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? "h-14 px-5 rounded-2xl bg-charcoal/95 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
              : "h-20 px-8 bg-transparent"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shadow-accent transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_hsl(162_65%_30%/0.5)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 3.69 1.97 6.91 4.91 8.62l1.59-4.88A4 4 0 0 1 12 8a4 4 0 0 1 3.5 5.74l1.59 4.88C20.03 18.91 22 15.69 22 12c0-5.52-4.48-10-10-10z" />
              </svg>
            </div>
            <div className="leading-none">
              <div className="font-display text-sm font-bold text-white tracking-tight leading-tight">Dr. Gupta</div>
              <div className="text-[9px] text-white/50 font-medium tracking-widest uppercase">Superspecialized Dentistry</div>
            </div>
          </a>

          {/* Desktop links — pill group inspired by rachit.pro */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="relative px-3.5 py-2 text-sm font-medium text-white/65 hover:text-white transition-colors duration-200 rounded-xl hover:bg-white/8 group"
              >
                {l.label}
                {/* Tubelight bottom glow on hover */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-accent group-hover:w-4/5 transition-all duration-300 rounded-full" />
              </a>
            ))}
          </div>

          {/* Right: phone + CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="tel:+919897777671"
              className="flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors duration-200"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="text-[13px]">+91 98977 77671</span>
            </a>
            <a
              href="https://wa.me/919897777671?text=Hi%2C%20I%20came%20from%20your%20website%20and%20would%20like%20to%20book%20an%20appointment%20at%20Dr.%20Gupta%20Superspecialized%20Dentistry."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent/85 active:scale-[0.97] transition-all duration-200 shadow-[0_0_14px_hsl(162_65%_30%/0.4)] hover:shadow-[0_0_22px_hsl(162_65%_30%/0.55)]"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mx-3 mt-2 rounded-2xl bg-charcoal/96 backdrop-blur-xl border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.4)] overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18, delay: i * 0.04 }}
                  className="flex items-center gap-3 px-3 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/8 font-medium text-sm transition-all duration-150"
                  onClick={() => setOpen(false)}
                >
                  <span className="w-1 h-1 rounded-full bg-accent" />
                  {l.label}
                </motion.a>
              ))}
            </div>
            <div className="px-4 pb-4 border-t border-white/8 pt-3">
              <a
                href="https://wa.me/919897777671?text=Hi%2C%20I%20came%20from%20your%20website%20and%20would%20like%20to%20book%20an%20appointment%20at%20Dr.%20Gupta%20Superspecialized%20Dentistry."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/85 active:scale-[0.98] transition-all duration-200"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
