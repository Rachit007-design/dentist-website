import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-28 bg-charcoal text-charcoal-foreground relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }} />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-accent/15 blur-[80px] pointer-events-none" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 mb-6">
            <CalendarCheck className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">Book Today</span>
          </div>

          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Your best smile<br />
            <span className="text-gradient-emerald">starts with one call.</span>
          </h2>

          <p className="text-charcoal-foreground/55 text-lg mb-10 leading-relaxed max-w-lg mx-auto">
            Free consultation for new patients. No waiting weeks — same-day emergency slots available. G-25, Shri Shyam Tower, Modipuram, Meerut.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/919897777671?text=Hi%2C%20I%20came%20from%20your%20website%20and%20would%20like%20to%20book%20an%20appointment%20at%20Dr.%20Gupta%20Superspecialized%20Dentistry."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-accent text-accent-foreground text-base font-semibold hover:bg-accent/90 active:scale-[0.98] transition-all duration-200 shadow-accent group"
            >
              Book on WhatsApp
              <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
            <a
              href="tel:+919897777671"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-charcoal-foreground/20 text-charcoal-foreground/80 text-base font-medium hover:border-charcoal-foreground/40 hover:bg-charcoal-foreground/5 active:scale-[0.98] transition-all duration-200"
            >
              Call +91 98977 77671
            </a>
          </div>

          {/* Trust micro-strip */}
          <div className="flex flex-wrap justify-center items-center gap-6 mt-10">
            {["Free First Consultation", "Zero Hidden Charges", "Same-Day Emergencies", "Open Mon–Sat 10AM–8PM"].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-accent" />
                <span className="text-xs text-charcoal-foreground/45 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;