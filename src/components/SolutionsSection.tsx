import { motion } from "framer-motion";
import {
  Microscope,
  Zap,
  Smile,
  Shield,
  Scissors,
  Sparkles,
  Braces,
  HeartPulse,
} from "lucide-react";

const treatments = [
  {
    icon: Microscope,
    title: "Microscopic Root Canal",
    description: "Painless RCT under surgical magnification. Our gold standard for saving infected teeth — done in a single visit for most cases.",
    tag: "Most Requested",
    tagColor: "bg-accent/10 text-accent",
    colSpan: "md:col-span-2",
  },
  {
    icon: Zap,
    title: "Dental Implants",
    description: "Immediate implantology with German-certified protocols by Dr. Anusar Gupta — certified Strategic Implantologist.",
    tag: "Specialist",
    tagColor: "bg-gold/10 text-gold-foreground",
    colSpan: "",
  },
  {
    icon: Smile,
    title: "Smile Makeover",
    description: "Digital Smile Designing with composite veneers, crowns, and teeth whitening crafted for your face structure.",
    tag: "Dr. Garima",
    tagColor: "bg-accent/10 text-accent",
    colSpan: "",
  },
  {
    icon: Sparkles,
    title: "Laser Dentistry",
    description: "Laser gum surgery, whitening, and precision soft-tissue procedures with zero blades, zero stitches.",
    tag: "Advanced",
    tagColor: "bg-accent/10 text-accent",
    colSpan: "",
  },
  {
    icon: Braces,
    title: "Invisible Braces",
    description: "Clear aligner therapy and ceramic bracket systems for discreet teeth straightening at any age.",
    tag: "",
    tagColor: "",
    colSpan: "",
  },
  {
    icon: Shield,
    title: "Ceramic Crowns & Bridges",
    description: "Metal-free, lifelike restorations matched exactly to your natural tooth color and anatomy.",
    tag: "",
    tagColor: "",
    colSpan: "",
  },
  {
    icon: Scissors,
    title: "Oral & Maxillofacial Surgery",
    description: "Impacted wisdom teeth, post-surgical orthodontics, and complex extractions handled in-house.",
    tag: "",
    tagColor: "",
    colSpan: "",
  },
  {
    icon: HeartPulse,
    title: "Pediatric Dentistry",
    description: "A gentle, child-friendly approach to dental care — building healthy habits from the first tooth.",
    tag: "",
    tagColor: "",
    colSpan: "",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

const TreatmentsSection = () => {
  return (
    <section id="treatments" className="py-28 bg-background">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/8 border border-accent/20 mb-5">
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">Our Specializations</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Superspecialized care<br className="hidden md:block" /> for every need.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From a child's first check-up to full-mouth rehabilitation — evidence-based, technology-driven dentistry under one roof.
          </p>
        </motion.div>

        {/* Asymmetric bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {treatments.map((t) => (
            <motion.div
              key={t.title}
              variants={cardVariants}
              className={`group relative bg-card rounded-3xl p-8 border border-border/60 hover:border-accent/30 shadow-level-1 hover:shadow-level-2 transition-all duration-300 hover:-translate-y-1 ${t.colSpan}`}
            >
              {/* Accent top line on hover */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-accent/8 flex items-center justify-center group-hover:bg-accent/15 transition-colors duration-300">
                  <t.icon className="w-5 h-5 text-accent" strokeWidth={1.5} />
                </div>
                {t.tag && (
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase ${t.tagColor}`}>
                    {t.tag}
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg font-bold text-foreground mb-2.5 leading-snug">{t.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{t.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TreatmentsSection;
