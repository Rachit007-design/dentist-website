import { motion } from "framer-motion";

const stats = [
  { value: "891+", label: "5-Star Reviews", note: "on Justdial" },
  { value: "15+", label: "Years of Practice", note: "in Meerut" },
  { value: "10,000+", label: "Patients Treated", note: "and smiling" },
  { value: "2", label: "Specialist Doctors", note: "MDS qualified" },
  { value: "98.7%", label: "Success Rate", note: "implant procedures" },
  { value: "1-Visit", label: "Root Canals", note: "most cases" },
  { value: "0", label: "Blade Surgeries", note: "laser-first policy" },
  { value: "4.9★", label: "Google Rating", note: "840+ reviews" },
];

const StatsSection = () => {
  return (
    <section id="stats" className="py-28 bg-charcoal text-charcoal-foreground overflow-hidden">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 mb-5">
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">Why Patients Choose Us</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Numbers that speak<br />louder than words.
          </h2>
          <p className="text-charcoal-foreground/55 text-lg max-w-md mx-auto">
            A decade and a half of building trust — one painless appointment at a time.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-charcoal-foreground/8 rounded-3xl overflow-hidden border border-charcoal-foreground/10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="bg-charcoal p-8 hover:bg-charcoal-foreground/5 transition-colors duration-300 group"
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2 tabular-nums group-hover:scale-105 transition-transform duration-300 origin-left">
                {s.value}
              </div>
              <div className="font-semibold text-charcoal-foreground text-sm mb-1">{s.label}</div>
              <div className="text-xs text-charcoal-foreground/40">{s.note}</div>
            </motion.div>
          ))}
        </div>

        {/* Kinetic marquee strip */}
        <div className="mt-16 overflow-hidden">
          <div className="flex animate-marquee gap-8 w-max">
            {[...Array(2)].map((_, rep) => (
              ["Painless Root Canal", "Dental Implants", "Laser Dentistry", "Smile Makeover", "Invisible Braces", "Full Mouth Rehabilitation", "Ceramic Crowns", "Pediatric Care"].map((item, i) => (
                <div key={`${rep}-${i}`} className="flex items-center gap-4 whitespace-nowrap">
                  <span className="text-charcoal-foreground/25 font-medium text-sm">{item}</span>
                  <span className="w-1 h-1 rounded-full bg-accent/50" />
                </div>
              ))
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
