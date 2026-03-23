import { motion } from "framer-motion";
import { Award, GraduationCap, Star } from "lucide-react";
import doctorAnusarImg from "@/assets/doctor-anusar.png";

const doctors = [
  {
    name: "Dr. Anusar Gupta",
    credential: "MDS — Oral & Maxillofacial Prosthodontics",
    institute: "KGMC Lucknow & VMMC Safdarjung Hospital, New Delhi",
    specialties: [
      "Certified Strategic Implantologist — Germany",
      "Immediate Implantology Specialist",
      "Oral & Maxillofacial Prosthodontist",
      "Distinguished Alumni Award, 2014",
    ],
    quote: "Every patient deserves a smile they're proud of — built to last a lifetime.",
    image: doctorAnusarImg,
    initials: null,
    accentLight: "from-accent/5 to-transparent",
  },
  {
    name: "Dr. Garima Gupta",
    credential: "MDS — Endodontics & Conservative Dentistry",
    institute: "Specialist in Cosmetic & Restorative Dentistry",
    specialties: [
      "Painless Root Canal Specialist",
      "Digital Smile Designer",
      "Laser & Cosmetic Dentistry",
      "Full Mouth Rehabilitation",
    ],
    quote: "A comfortable patient is a trusting patient. Pain-free care is not a luxury — it's our standard.",
    image: null,
    initials: "GG",
    accentLight: "from-accent/5 to-transparent",
  },
];

const DoctorsSection = () => {
  return (
    <section id="doctors" className="py-28 bg-secondary/40">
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
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">Meet the Specialists</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Your smile, in the right hands.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            Our doctors bring superspecialized qualifications and genuine warmth to every appointment.
          </p>
        </motion.div>

        {/* Doctor cards — asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border/60 shadow-level-2 hover:shadow-level-3 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Gradient bg hint */}
              <div className={`absolute inset-0 bg-gradient-to-br ${doc.accentLight} pointer-events-none`} />

              <div className="relative flex flex-col sm:flex-row gap-0">
                {/* Photo / Monogram */}
                <div className="sm:w-44 sm:shrink-0 overflow-hidden rounded-t-3xl sm:rounded-l-3xl sm:rounded-tr-none">
                  {doc.image ? (
                    <img
                      src={doc.image}
                      alt={`Portrait of ${doc.name}`}
                      className="w-full h-48 sm:h-full object-cover object-top grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-48 sm:h-full bg-gradient-to-br from-accent/25 via-accent/15 to-accent/5 flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center shadow-accent">
                        <span className="font-display text-2xl font-bold text-accent-foreground">{doc.initials}</span>
                      </div>
                      <span className="text-xs font-medium text-accent/70 tracking-wide">Dr. Garima Gupta</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-7">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className="w-3 h-3 fill-gold text-gold" />
                    ))}
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground mb-1">{doc.name}</h3>

                  <div className="flex items-center gap-1.5 mb-1">
                    <GraduationCap className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
                    <span className="text-xs font-semibold text-accent">{doc.credential}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-5">{doc.institute}</p>

                  <ul className="space-y-2 mb-5">
                    {doc.specialties.map((sp, si) => (
                      <li key={si} className="flex items-start gap-2">
                        <Award className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" strokeWidth={1.5} />
                        <span className="text-xs text-foreground/70">{sp}</span>
                      </li>
                    ))}
                  </ul>

                  <blockquote className="border-l-2 border-accent/40 pl-3">
                    <p className="text-xs text-muted-foreground italic leading-relaxed">"{doc.quote}"</p>
                  </blockquote>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
