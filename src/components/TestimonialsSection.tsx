import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Modipuram, Meerut",
    text: "Dr. Anusar Gupta did my dental implant in a single session. I had anxiety about the procedure for months — it was completely painless. The clinic is spotlessly clean and the staff treats you like family. Best decision I ever made.",
    service: "Dental Implant",
    initials: "PS",
  },
  {
    name: "Rajesh Kumar Garg",
    location: "Shastri Nagar, Meerut",
    text: "My root canal was done under microscope and I didn't feel a thing. Dr. Garima was incredibly patient, explained everything step by step. Got it done in one appointment. I've been recommending this clinic to everyone.",
    service: "Microscopic RCT",
    initials: "RK",
  },
  {
    name: "Ananya Verma",
    location: "Mawana Road, Meerut",
    text: "I came for smile makeover — invisible aligners and laser whitening. The Digital Smile Design previewed exactly what I'd get before starting. 8 months later, the result is stunning. My confidence has completely changed.",
    service: "Smile Makeover",
    initials: "AV",
  },
  {
    name: "Suresh Agarwal",
    location: "Kanker Khera, Meerut",
    text: "My son was terrified of dentists. Dr. Garima spent 20 minutes just talking to him before touching a single instrument. He fell asleep! They turned a nightmare into something he's actually willing to repeat.",
    service: "Pediatric Dentistry",
    initials: "SA",
  },
  {
    name: "Meenu Tyagi",
    location: "Hapur Road, Meerut",
    text: "Had gum surgery done with laser — no bleeding, no stitches, barely any swelling. I was back at work the same afternoon. The technology here is genuinely on another level compared to what I'd seen before.",
    service: "Laser Gum Surgery",
    initials: "MT",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-28 bg-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/8 border border-accent/20 mb-5">
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">Patient Stories</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Trusted by Meerut.<br />Proven by results.
          </h2>
          <p className="text-muted-foreground text-lg">
            5.0 stars · 891+ reviews on Justdial · 4.9 on Google
          </p>
        </motion.div>

        {/* Masonry-style 2-col layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative bg-card rounded-3xl p-7 border border-border/60 shadow-level-1 hover:shadow-level-2 hover:-translate-y-1 transition-all duration-300 ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              {/* Gradient top line */}
              <div className="absolute top-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Quote icon */}
              <Quote className="w-6 h-6 text-accent/25 mb-4" strokeWidth={1} />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} className="w-3.5 h-3.5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-foreground/75 leading-relaxed text-sm mb-6">"{t.text}"</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold text-xs">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.location}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-accent/8 text-[10px] font-semibold text-accent tracking-wide border border-accent/15">
                  {t.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
