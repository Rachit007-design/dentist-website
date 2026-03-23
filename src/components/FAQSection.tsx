import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is root canal treatment painful?",
    a: "Not with us. We use advanced local anaesthesia protocols and work under microscopic magnification, which allows far greater precision. The vast majority of our patients report feeling nothing during the procedure — many are surprised at how comfortable it is. Most single-canal cases are completed in one visit.",
  },
  {
    q: "Who is Dr. Anusar Gupta and what makes him a specialist?",
    a: "Dr. Anusar Gupta holds an MDS from KGMC Lucknow and VMMC Safdarjung Hospital, New Delhi — two of India's premier dental institutions. He is a certified Strategic Implantologist trained in Germany and received the Distinguished Alumni Award in 2014. He specialises in dental implants, oral & maxillofacial prosthodontics, and complex full-mouth rehabilitation.",
  },
  {
    q: "What is Digital Smile Design?",
    a: "Digital Smile Design (DSD) is a planning protocol where we photograph and digitally model your face and teeth to create a preview of your final smile before any treatment begins. You approve the outcome first — then we craft it. It eliminates guesswork and ensures your smile is designed to suit your facial proportions, not a generic template.",
  },
  {
    q: "How long does a dental implant procedure take?",
    a: "We practice immediate implantology — which means the implant is placed in a single session. The implant integrates with your bone over 3–6 months, after which the final crown is placed. Total treatment time is typically 4–6 months, but you can leave with a provisional tooth the same day in most cases.",
  },
  {
    q: "What is laser dentistry and is it safe?",
    a: "Laser dentistry uses focused light energy to perform soft-tissue procedures (gum surgery, whitening, biopsies) with no blades, no stitches, and minimal bleeding. It is extremely safe, and healing is dramatically faster. It is our preferred method for gum surgeries, frenectomies, and cavity treatment in sensitive patients.",
  },
  {
    q: "Do you treat children? From what age?",
    a: "Yes. Our pediatric dentistry approach is built around comfort and trust. We see children from their first tooth eruption (around 6–12 months) onward. Early dental visits prevent decay, establish healthy habits, and eliminate dental anxiety before it develops.",
  },
  {
    q: "Where is the clinic located and what are the hours?",
    a: "We are located at G-25, Shri Shyam Tower, Pallav Puram Phase 2, Modipuram, Meerut — behind SBI Bank. Clinic hours are Monday–Saturday: 10:00 AM to 8:00 PM. Sunday by appointment only. You can book via WhatsApp for the fastest response.",
  },
  {
    q: "How soon can I get an appointment?",
    a: "For non-emergency consultations, appointments are typically available within 24–48 hours. For dental emergencies (severe toothache, broken tooth, abscess), we prioritize same-day slots. Message us on WhatsApp for the fastest response.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-28 bg-secondary/40">
      <div className="container max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/8 border border-accent/20 mb-5">
            <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">Common Questions</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Questions patients always ask.
          </h2>
          <p className="text-muted-foreground text-lg">Straight answers. No clinical jargon.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card rounded-2xl border border-border/60 shadow-level-1 px-6 data-[state=open]:border-accent/30 data-[state=open]:shadow-level-2 transition-all duration-300"
              >
                <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline py-5 hover:text-accent transition-colors [&[data-state=open]]:text-accent">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-sm">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
